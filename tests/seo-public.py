"""Read-only public audit. Run from repo root. Never follow a redirect or crawl a discovered link."""
import os
import subprocess
from html.parser import HTMLParser
from urllib.error import HTTPError
from urllib.request import build_opener, HTTPRedirectHandler, Request
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

ORIGIN = "https://www.smarterlogicweb.com"
PRIORITY = ["/", "/services", "/creation-site-internet/paris"]


class NoFollow(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonicals = []
        self.directives = []

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "link" and data.get("rel") == "canonical":
            self.canonicals.append(data.get("href"))
        if tag == "meta" and data.get("name", "").lower() in ("robots", "googlebot", "oai-searchbot"):
            self.directives.append(data.get("content", ""))


def expected():
    # Use the reviewed local allowlist, never remote sitemap entries as crawl targets.
    code = """import {getIndexingRoute} from './public-indexing.js';
    const result = getIndexingRoute(new Request(process.argv[1]), {SLW_PUBLIC_INDEXING:'on'});
    console.log(await result.text());"""
    xml = subprocess.check_output(["node", "--input-type=module", "-e", code, ORIGIN + "/sitemap.xml"])
    urls = locations(xml)
    assert len(set(urls)) == len(urls) == 21
    assert all(url.startswith(ORIGIN + "/") and "/archives" not in url for url in urls)
    return urls


def locations(xml):
    return [loc.text for loc in ElementTree.fromstring(xml).findall("./{*}url/{*}loc")]


def check_page(url, html, headers):
    head = Head()
    head.feed(html)
    assert len(head.canonicals) == 1 and head.canonicals[0] in (
        [url, ORIGIN] if url == ORIGIN + "/" else [url]
    ), (url, head.canonicals)
    directives = head.directives + [headers.get("x-robots-tag", "")]
    for value in directives:
        assert "noindex" not in value.lower() and "none" not in value.lower(), (url, value)
    print("OK", url, head.canonicals, directives)


def audit(fetch):
    urls = expected()
    for agent in ("SLW-Audit", "Googlebot", "OAI-SearchBot"):
        print(agent, flush=True)
        robots = RobotFileParser()
        rules = fetch(ORIGIN + "/robots.txt", agent)
        robots.parse(rules.splitlines())
        assert ORIGIN + "/sitemap.xml" in (robots.site_maps() or [])
        assert sorted(locations(fetch(ORIGIN + "/sitemap.xml", agent))) == sorted(urls)
        for url in urls:
            assert robots.can_fetch(agent, url), (agent, url)
            if agent == "SLW-Audit" or url.removeprefix(ORIGIN) in PRIORITY:
                fetch(url, agent, page=True)


def production():
    opener = build_opener(NoFollow())

    def fetch(url, agent, page=False):
        with opener.open(Request(url, headers={"User-Agent": agent}), timeout=20) as response:
            assert response.status == 200
            html = response.read().decode()
            if page:
                check_page(url, html, response.headers)
            return html

    audit(fetch)
    for path in PRIORITY:
        for host in ("http://www.smarterlogicweb.com", "http://smarterlogicweb.com", "https://smarterlogicweb.com"):
            try:
                fetch(host + path, "SLW-Audit")
            except HTTPError as error:
                location = error.headers.get("Location")
                assert error.code in (301, 308) and location in (
                    [ORIGIN + path, "https://smarterlogicweb.com" + path]
                    if host == "http://smarterlogicweb.com" else [ORIGIN + path]
                ), (host, path, error.code, location)
                print(host + path, error.code, location)
            else:
                raise AssertionError("Expected permanent redirect for " + host + path)


def local(port):
    """Check HTML on the local HTTPS Worker with the canonical hostname."""
    from playwright.sync_api import sync_playwright

    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("CHROMIUM_PATH"),
            args=["--no-proxy-server", f"--host-resolver-rules=MAP www.smarterlogicweb.com 127.0.0.1:{port}"],
        )
        pages = {}

        def fetch(url, agent, page=False):
            if agent not in pages:
                tab = browser.new_page(ignore_https_errors=True, user_agent=agent, java_script_enabled=False)
                tab.route("**/*", lambda r: r.continue_() if r.request.resource_type == "document"
                          and r.request.url.startswith(ORIGIN + "/") else r.abort())
                pages[agent] = tab
            response = pages[agent].goto(url)
            assert response.url == url and response.status == 200, (url, response.status)
            html = response.text()
            if page:
                check_page(url, html, response.headers)
            return html

        audit(fetch)
        browser.close()


if __name__ == "__main__":
    if "WORKER_PORT" in os.environ:
        local(int(os.environ["WORKER_PORT"]))
    else:
        production()
