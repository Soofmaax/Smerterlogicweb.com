"""Run with a compiled local Wrangler Worker listening on port 8787."""
import os
import unittest

from playwright.sync_api import expect, sync_playwright


class WorkerJourney(unittest.TestCase):
    def test_public_journeys(self):
        origin = "http://127.0.0.1:8787"
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
            for english in (False, True):
                prefix = "/en" if english else ""
                for width in (390, 1440):
                    with self.subTest(english=english, width=width):
                        page = browser.new_page(viewport={"width": width, "height": 900})
                        page.route("**/*", lambda route: route.continue_()
                                   if route.request.url.startswith(origin + "/") else route.abort())
                        response = page.goto(origin + (prefix or "/"))
                        self.assertEqual(response.status, 200)
                        self.assertIn("noindex", response.headers["x-robots-tag"])
                        if width == 390:
                            menu = page.get_by_role("button", name="Open menu" if english else "Ouvrir le menu")
                            menu.click()
                            page.keyboard.press("Escape")
                            expect(menu).to_be_focused()
                            menu.click()
                        nav = page.locator("header nav:visible")
                        nav.locator("summary").first.focus()
                        page.keyboard.press("Enter")
                        nav.get_by_text("BMS Ventousage").click()
                        expect(page.locator("#bms")).to_be_visible()
                        page.goto(origin + (prefix or "/"))
                        page.get_by_role("link", name="Discuss my project" if english else "Parler de mon projet", exact=True).first.click()
                        expect(page).to_have_url(origin + prefix + "/contact")
                        expect(page.locator('main a[href="https://wa.me/33744407973"]')).to_have_count(1)
                        expect(page.locator("main form")).to_have_count(0)
                        manifest = page.request.get(origin + "/site.webmanifest", max_redirects=0)
                        self.assertEqual(manifest.status, 308)
                        self.assertEqual(manifest.headers["location"], "/manifest.webmanifest")
                        page.close()
            browser.close()


if __name__ == "__main__":
    unittest.main()
