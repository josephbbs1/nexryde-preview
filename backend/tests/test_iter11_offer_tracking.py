# Iteration 11: /api/app App Store URL fix, Play referrer, desktop; static HTML copy/pixel/tracking checks
import os
import re
from urllib.parse import urlparse, parse_qs, unquote
import requests
import pytest

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')
ANDROID_UA = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36"
IPHONE_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1"
DESKTOP_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
Q = ("utm_source=meta&utm_medium=paid_social&utm_campaign=nexryde_driver_lagos_120251029169820507"
     "&utm_content=driver_120251029353940507&utm_term=120251029353180507&placement=fb_feed&site_source=fb")


def _get(path, ua):
    return requests.get(f"{BASE_URL}{path}", headers={"User-Agent": ua}, allow_redirects=False, timeout=20)


# /api/app iOS
def test_ios_redirect_canonical_url():
    r = _get(f"/api/app?{Q}", IPHONE_UA)
    assert r.status_code == 302
    loc = r.headers["location"]
    assert "apple-store" not in loc
    assert loc == "https://apps.apple.com/app/id6766440778?pt=128351096&ct=nexryde_driver_lagos_120251029169820507&mt=8"


# /api/app Android
def test_android_redirect_full_referrer():
    r = _get(f"/api/app?{Q}", ANDROID_UA)
    assert r.status_code == 302
    loc = r.headers["location"]
    assert loc.startswith("https://play.google.com/store/apps/details?id=com.nexryde.app&referrer=")
    ref = parse_qs(urlparse(loc).query)["referrer"][0]
    inner = parse_qs(ref)
    assert inner["utm_source"] == ["meta"]
    assert inner["utm_medium"] == ["paid_social"]
    assert inner["utm_campaign"] == ["nexryde_driver_lagos_120251029169820507"]
    assert inner["utm_content"] == ["driver_120251029353940507"]
    assert inner["utm_term"] == ["120251029353180507"]
    assert "placement" not in inner and "site_source" not in inner


# /api/app desktop
def test_desktop_redirect_preserves_utms():
    r = _get(f"/api/app?{Q}", DESKTOP_UA)
    assert r.status_code == 302
    loc = r.headers["location"]
    assert "/download?desktop=1" in loc
    assert "utm_campaign=nexryde_driver_lagos_120251029169820507" in loc
    assert "utm_term=120251029353180507" in loc


def test_stats_endpoint():
    r = requests.get(f"{BASE_URL}/api/app/stats", timeout=20)
    assert r.status_code == 200
    d = r.json()
    assert all(isinstance(d[k], int) for k in ("total", "android", "ios", "desktop"))


@pytest.fixture(scope="module")
def index_html():
    r = requests.get(f"{BASE_URL}/", timeout=20)
    assert r.status_code == 200
    return r.text


@pytest.fixture(scope="module")
def blog_html():
    r = requests.get(f"{BASE_URL}/blog/nexryde-launches-nigeria-may-2026/index.html", timeout=20)
    assert r.status_code == 200
    return r.text


# Pixel init once, StoreClick + Lead present, no fake registration
@pytest.mark.parametrize("which", ["index_html", "blog_html"])
def test_pixel_and_events(which, request):
    html = request.getfixturevalue(which)
    assert len(re.findall(r"fbq\(\s*'init'", html)) == 1
    assert len(re.findall(r"fbq\(\s*'track'\s*,\s*'PageView'", html)) == 1
    assert html.count("'StoreClick'") == 2
    # iter12: comments may mention CompleteRegistration; assert no fbq call fires it
    assert not re.search(r"fbq\([^)]*CompleteRegistration", html) and "'Purchase'" not in html
    assert "apple-store" not in html
    assert "https://apps.apple.com/app/id6766440778" in html
    assert "store_click" in html


def test_index_meta_copy(index_html):
    assert "first 30 trips subscription-free" in index_html
    assert not re.search(r"\b(20|15) free trips", index_html, re.I)


def test_blog_static_copy(blog_html):
    low = blog_html.lower()
    assert "30 free trips" in low
    assert not re.search(r"\b(20|15) free trips|30 driving days|30-day trial|7-day", low)
    assert "18,000" in blog_html
