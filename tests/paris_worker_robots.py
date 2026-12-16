"""Run against Wrangler dev --local --local-protocol https --port 8199."""
import os
import unittest
from html.parser import HTMLParser
from urllib.parse import urlsplit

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


class ParisWorkerRobots(unittest.TestCase):
    def test_compiled_worker(self):
        port = int(os.environ.get("WORKER_PORT", "8199"))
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
                    for path in (PARIS, "/creation-site-internet/niort", "/refonte-web/paris"):
                        response = page.goto(origin + path)
                        self.assertEqual(response.status, 200)
                        excluded = host == PREVIEW or path != PARIS
                        self.assertEqual("noindex" in response.headers.get("x-robots-tag", "").lower(), excluded)
                        tags = RobotsTags()
                        tags.feed(response.text())
                        self.check_meta(tags.values, host, path)
                        self.check_hydrated(page, host, path)

                    page.goto(origin + "/services")
                    page.evaluate("window.__parisClientNavigation = true")
                    page.get_by_role("link", name="Création de site vitrine à Paris", exact=True).click()
                    expect(page).to_have_url(origin + PARIS)
                    self.check_hydrated(page, host, PARIS)
                    self.assertTrue(page.evaluate("window.__parisClientNavigation === true"))
                    page.close()
            browser.close()

    def check_meta(self, values, host, path):
        noindex = any("noindex" in value.lower() for value in values)
        if path != PARIS:
            self.assertTrue(noindex, (host, path, values))
        elif host == PUBLIC:
            self.assertFalse(noindex, (host, path, values))

    def check_hydrated(self, page, host, path):
        menu = page.get_by_role("button", name="Ouvrir le menu")
        menu.click()
        expect(page.get_by_role("dialog")).to_be_visible()
        page.keyboard.press("Escape")
        expect(menu).to_be_focused()
        values = page.locator('meta[name="robots"], meta[name="googlebot"]').evaluate_all(
            "(elements) => elements.map(element => element.content)"
        )
        self.check_meta(values, host, path)


if __name__ == "__main__":
    unittest.main()
