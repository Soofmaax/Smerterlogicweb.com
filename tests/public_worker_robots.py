"""Run against Wrangler dev --local --local-protocol https --port 8199."""
import json
import os
import unittest
from html.parser import HTMLParser
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright


PUBLIC = "www.smarterlogicweb.com"
PREVIEW = "slw-review.workers.dev"
PARIS = "/creation-site-internet/paris"


class RobotsTags(HTMLParser):
    def __init__(self):
        super().__init__()
        self.values = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta" and attrs.get("name", "").lower() in ("robots", "googlebot"):
            self.values.append(attrs.get("content", ""))


class PublicWorkerRobots(unittest.TestCase):
    def test_compiled_worker(self):
        port = int(os.environ.get("WORKER_PORT", "8199"))
        indexing_on = os.environ.get("EXPECT_PUBLIC_INDEXING", "on") == "on"
        hosts = (PUBLIC, PREVIEW)
        rules = ", ".join(f"MAP {host} 127.0.0.1:{port}" for host in hosts)
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(
                executable_path=os.environ.get("CHROMIUM_PATH"),
                args=["--no-proxy-server", "--host-resolver-rules=" + rules],
            )
            for host in hosts:
                with self.subTest(host=host):
                    page = browser.new_page(ignore_https_errors=True, viewport={"width": 390, "height": 844})
                    page.route("**/*", lambda route: route.continue_()
                               if urlsplit(route.request.url).hostname in hosts else route.abort())
                    origin = "https://" + host
                    if host == PUBLIC and indexing_on:
                        self.check_ard(page, origin)
                    eligible = ("/", "/services", "/blog", "/blog/charlotte-fleury-site-vitrine",
                                "/en", "/en/services", "/en/blog", PARIS)
                    excluded = ("/creation-site-internet/niort", "/refonte-web/paris", "/blog/archives")
                    for path in eligible + excluded:
                        response = page.goto(origin + path)
                        self.assertEqual(response.status, 200, path)
                        restricted = host == PREVIEW or not indexing_on or path in excluded
                        self.assertEqual("noindex" in response.headers.get("x-robots-tag", "").lower(), restricted, path)
                        tags = RobotsTags()
                        tags.feed(response.text())
                        self.check_meta(tags.values, restricted, path)
                        self.check_hydrated(page, restricted, path)

                    for start, destination in (("/services", PARIS),
                                               ("/blog", "/blog/charlotte-fleury-site-vitrine"),
                                               ("/blog", "/blog/archives"),
                                               ("/en/blog", "/en/blog/bms-ventousage-service-website")):
                        page.goto(origin + start)
                        page.evaluate("window.__clientNavigation = true")
                        page.locator(f'main a[href="{destination}"]').first.click()
                        expect(page).to_have_url(origin + destination)
                        restricted = host == PREVIEW or not indexing_on or destination in excluded
                        self.check_hydrated(page, restricted, destination)
                        self.assertTrue(page.evaluate("window.__clientNavigation === true"))
                    page.close()
            browser.close()

    def check_ard(self, page, origin):
        sitemap = page.goto(origin + "/sitemap.xml")
        urls = {node.text for node in ElementTree.fromstring(sitemap.body()).findall("./{*}url/{*}loc")}
        self.assertEqual(len(urls), 21)
        response = page.goto(origin + "/.well-known/ard.json")
        self.assertEqual(response.status, 200)
        self.assertEqual(response.headers["content-type"].split(";")[0], "application/json")
        manifest = json.loads(response.body())
        self.assertEqual(manifest["specVersion"], "0.91")
        self.assertEqual(len(manifest["entries"]), 1)
        entry = manifest["entries"][0]
        self.assertNotIn("url", entry)
        self.assertEqual(entry["type"], "application/ld+json")
        self.assertEqual(entry["data"]["@type"], "ItemList")
        items = entry["data"]["itemListElement"]
        self.assertTrue(items)
        for position, item in enumerate(items, 1):
            self.assertEqual(item["position"], position)
            self.assertIn(item["url"], urls)

    def check_meta(self, values, restricted, path):
        # Paris is prerendered with neutral metadata and is protected by HTTP.
        if path == PARIS and restricted:
            return
        self.assertEqual(any("noindex" in value.lower() for value in values), restricted, path)

    def check_hydrated(self, page, restricted, path):
        name = "Open menu" if path == "/en" or path.startswith("/en/") else "Ouvrir le menu"
        menu = page.get_by_role("button", name=name)
        menu.click()
        expect(page.get_by_role("dialog")).to_be_visible()
        page.keyboard.press("Escape")
        expect(menu).to_be_focused()
        values = page.locator('meta[name="robots"], meta[name="googlebot"]').evaluate_all(
            "(elements) => elements.map(element => element.content)"
        )
        self.check_meta(values, restricted, path)


if __name__ == "__main__":
    unittest.main()
