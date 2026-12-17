"""Recette sans transmission : Chrome intercepte et simule le script GTM."""
from os import getenv
from time import monotonic, sleep
from playwright.sync_api import sync_playwright, expect

BASE=getenv("SLW_TEST_URL", "http://127.0.0.1:3117")

def run(browser, width, english):
    context=browser.new_context(viewport={"width":width,"height":850}, is_mobile=width<600, has_touch=width<600)
    hits=[]
    def intercept(route):
        hits.append(route.request.url)
        route.fulfill(content_type="text/javascript", body="") if "/gtm.js?" in route.request.url else route.abort()
    context.route("https://www.googletagmanager.com/**", intercept)
    context.route("https://*.google-analytics.com/**", intercept)
    context.route("https://analytics.google.com/**", intercept)
    page=context.new_page()
    home="/en" if english else "/"
    contact="/en/contact" if english else "/contact"
    accept="Accept" if english else "Accepter"
    refuse="Decline" if english else "Refuser"
    page.goto(BASE+home+"?email=private%40example.test#private")
    expect(page.get_by_role("button",name=accept,exact=True)).to_be_visible(timeout=25000)
    panel = page.get_by_role("region", name="Audience measurement" if english else "Mesure d’audience")
    assert not panel.evaluate("el => el.contains(document.activeElement)")
    assert not hits and not page.locator("#slw-gtm").count()
    page.get_by_role("button",name=refuse,exact=True).click()
    page.goto(BASE+contact+"?email=private%40example.test#private")
    manage=page.get_by_role("button",name="Manage cookies" if english else "Gérer les cookies")
    expect(manage).to_be_visible()
    assert not hits and not page.locator("#slw-gtm").count()
    def open_preferences():
        manage.press("Enter")
        expect(panel).to_be_focused()
        page.keyboard.press("Tab")
        expect(panel.get_by_role("link")).to_be_focused()
        page.keyboard.press("Tab")
        expect(panel.get_by_role("button", name=refuse, exact=True)).to_be_focused()

    open_preferences()
    page.keyboard.press("Enter")
    expect(manage).to_be_focused()
    open_preferences()
    page.keyboard.press("Tab")
    expect(panel.get_by_role("button", name=accept, exact=True)).to_be_focused()
    page.keyboard.press("Enter")
    expect(manage).to_be_focused()
    expect(page.locator("#slw-gtm")).to_have_count(1)
    events=lambda:page.evaluate("(window.dataLayer || []).filter(r => typeof r.event === 'string')")
    assert [r["event"] for r in events()]==["gtm.js","slw_analytics_init","slw_page_view"],events()
    assert events()[-1]["slw_page_location"]==BASE+contact,events()
    # Prevent any external navigation, but leave the page's document capture listener intact.
    page.evaluate("document.addEventListener('click', e => { if (e.target.closest('a[href^=\"https://wa.me\"], a[href^=\"mailto:\"]')) e.preventDefault(); });")
    wa=page.locator('a[href^="https://wa.me"]:visible').first
    expect(wa).to_be_visible()
    wa.click(button="right")
    assert len([r for r in events() if r["event"]=="slw_contact_click"])==0
    wa.click()
    assert events()[-1]["slw_contact_method"]=="whatsapp"
    email=page.locator('a[href^="mailto:"]:visible').first
    expect(email).to_be_visible()
    email.press("Enter")
    assert events()[-1]["slw_contact_method"]=="email"
    assert len([r for r in events() if r["event"]=="slw_contact_click"])==2
    assert all(not set(r)-{"event","gtm.start","slw_disabled","slw_page_location","slw_page_referrer","slw_contact_method"} for r in events())
    assert "private" not in str(events()) and "mailto:" not in str(events()) and "wa.me" not in str(events())
    if not english:
        # A regular Next Link must report exactly one new page view in the same document.
        page.locator('footer a[href="/services"]:visible').first.click()
        page.wait_for_url(BASE+"/services")
        end = monotonic() + 8
        while len([r for r in events() if r["event"] == "slw_page_view"]) < 2 and monotonic() < end:
            sleep(0.1)
        assert len([r for r in events() if r["event"] == "slw_page_view"]) == 2, events()
        assert events()[-1]["slw_page_location"]==BASE+"/services"
    page.evaluate("document.cookie='_ga=demo; Path=/';document.cookie='_ga_LOCALTEST=demo; Path=/';")
    open_preferences()
    with page.expect_navigation():
        page.keyboard.press("Enter")
    expect(manage).to_be_focused()
    expect(page.locator("#slw-gtm")).to_have_count(0)
    assert not [c for c in context.cookies() if c["name"].startswith("_ga")]
    assert len(hits)==1 and "gtm.js?id=GTM-LOCALTEST" in hits[0],hits
    if width == 390:
        page.get_by_role("button", name="Open menu" if english else "Ouvrir le menu").press("Enter")
    page.get_by_role("link", name="Basculer en français" if english else "Switch to English").press("Enter")
    expect(page.locator("html")).to_have_attribute("lang", "fr" if english else "en")
    translated_trigger = page.get_by_role("button", name="Gérer les cookies" if english else "Manage cookies")
    translated_trigger.press("Enter")
    translated_panel = page.get_by_role("region", name="Mesure d’audience" if english else "Audience measurement")
    expect(translated_panel).to_be_focused()
    translated_panel.get_by_role("button", name="Refuser" if english else "Decline").press("Enter")
    expect(translated_trigger).to_be_focused()
    context.close()
    print(f"PASS {width}px {('EN' if english else 'FR')}: absence/refus, accord, clics, absence d’URL brute, retrait")

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=getenv("CHROMIUM_BIN","/usr/bin/chromium"),args=["--no-sandbox"])
    for width, english in [(390,False),(1440,False),(390,True),(1440,True)]:
        run(browser,width,english)
