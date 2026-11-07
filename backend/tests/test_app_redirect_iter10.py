# Iteration 10: /api/app smart redirect (iOS -> App Store direct) + static blog HTML checks
import os
import re
import requests
import pytest

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')

ANDROID_UA = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36"
IPHONE_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1"
IPAD_UA = "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148"
DESKTOP_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"


def _get(path, ua, **kw):
    return requests.get(f"{BASE_URL}{path}", headers={"User-Agent": ua}, allow_redirects=False, timeout=20, **kw)


# Smart redirect - Android (regression)
def test_android_redirect_play_store():
    r = _get("/api/app", ANDROID_UA)
    assert r.status_code == 302
    assert r.headers["location"].startswith("https://play.google.com/store/apps/details?id=com.nexryde.app")


def test_android_redirect_with_utms():
    r = _get("/api/app?utm_source=fb&utm_campaign=TEST", ANDROID_UA)
    loc = r.headers["location"]
    assert r.status_code == 302
    assert "referrer=" in loc and "utm_campaign%3DTEST" in loc


# Smart redirect - iOS (new)
def test_iphone_redirect_app_store_with_campaign():
    r = _get("/api/app?utm_campaign=TEST", IPHONE_UA)
    assert r.status_code == 302
    assert r.headers["location"] == "https://apps.apple.com/app/apple-store/id6766440778?pt=128351096&ct=TEST&mt=8"


def test_iphone_redirect_default_ct():
    r = _get("/api/app", IPHONE_UA)
    assert r.status_code == 302
    assert r.headers["location"] == "https://apps.apple.com/app/apple-store/id6766440778?pt=128351096&ct=nexryde&mt=8"


def test_iphone_redirect_source_fallback_and_sanitize():
    r = _get("/api/app?utm_source=face book!", IPHONE_UA)
    assert r.status_code == 302
    assert "ct=face-book-" in r.headers["location"]
    assert "ios=1" not in r.headers["location"]


def test_ipad_redirect_app_store():
    r = _get("/api/app", IPAD_UA)
    assert r.status_code == 302
    assert r.headers["location"].startswith("https://apps.apple.com/app/apple-store/id6766440778")


# Smart redirect - Desktop (regression)
def test_desktop_redirect_download():
    r = _get("/api/app?utm_source=x", DESKTOP_UA)
    assert r.status_code == 302
    loc = r.headers["location"]
    assert "/download?desktop=1" in loc and "utm_source=x" in loc


# Static blog HTML
@pytest.fixture(scope="module")
def blog_html():
    r = requests.get(f"{BASE_URL}/blog/nexryde-launches-nigeria-may-2026/index.html", timeout=20)
    assert r.status_code == 200
    return r.text


def test_blog_has_pixel(blog_html):
    assert re.search(r"fbq\(\s*['\"]init['\"]\s*,\s*['\"]3704259373055072['\"]", blog_html)


def test_blog_has_tracking_script(blog_html):
    assert "nexrydeStoreUrl" in blog_html
    assert "landing-event" in blog_html


def test_blog_has_both_store_buttons(blog_html):
    assert "play.google.com/store/apps/details?id=com.nexryde.app" in blog_html
    assert "apple-store/id6766440778" in blog_html


def test_blog_no_stale_text(blog_html):
    assert "nexryde.com/app" not in blog_html.replace("nexrydeapp.com/app", "")
    assert "coming soon" not in blog_html.lower()
