# Iter12: Meta Pixel 'Lead' removed from store taps; StoreClick only; CompleteRegistration never fired
import os
import re
import pathlib
import urllib.parse
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')
FE = pathlib.Path('/app/frontend')
FILES = [FE / 'public/index.html', FE / 'scripts/prerender-blog-og.mjs',
         FE / 'public/blog/nexryde-launches-nigeria-may-2026/index.html']
LEAD_RE = re.compile(r"fbq\(\s*['\"]track(Custom)?['\"]\s*,\s*['\"]Lead['\"]")
CR_RE = re.compile(r"fbq\([^)]*CompleteRegistration")
STORE_RE = re.compile(r"fbq\(\s*'trackCustom'\s*,\s*'StoreClick'")


def _src_files():
    return FILES + [p for p in (FE / 'src').rglob('*') if p.suffix in ('.js', '.jsx', '.ts', '.tsx')]


# Source grep: no Lead / CompleteRegistration fbq calls
def test_no_lead_or_cr_in_source():
    for p in _src_files():
        t = p.read_text(errors='ignore')
        assert not LEAD_RE.search(t), f"Lead in {p}"
        assert not CR_RE.search(t), f"CompleteRegistration in {p}"


@pytest.mark.parametrize("rel", ['public/index.html', 'scripts/prerender-blog-og.mjs',
                                 'public/blog/nexryde-launches-nigeria-may-2026/index.html'])
def test_storeclick_twice(rel):
    assert len(STORE_RE.findall((FE / rel).read_text())) == 2


# Served HTML (catches stale dev-server template)
@pytest.mark.parametrize("path", ['/', '/blog/nexryde-launches-nigeria-may-2026/index.html'])
def test_served_html(path):
    r = requests.get(f"{BASE_URL}{path}", timeout=20)
    assert r.status_code == 200
    assert not LEAD_RE.search(r.text)
    assert not CR_RE.search(r.text)
    assert len(STORE_RE.findall(r.text)) == 2
    assert r.text.count("send('store_click'") == 2


# /api/app smart redirect regression
UAS = {
    'ios': "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15",
    'android': "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/120 Mobile",
    'desktop': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120",
}
Q = "utm_source=meta&utm_medium=paid_social&utm_campaign=nexryde_driver_lagos_120251029169820507"


@pytest.mark.parametrize("dev", ['ios', 'android', 'desktop'])
def test_api_app_redirect(dev):
    r = requests.get(f"{BASE_URL}/api/app?{Q}", headers={'User-Agent': UAS[dev]}, allow_redirects=False, timeout=20)
    assert r.status_code == 302
    loc = r.headers['location']
    if dev == 'ios':
        assert loc.startswith("https://apps.apple.com/app/id6766440778?pt=128351096&ct=") and loc.endswith("&mt=8")
    elif dev == 'android':
        assert loc.startswith("https://play.google.com/store/apps/details?id=com.nexryde.app")
        ref = urllib.parse.unquote(loc.split('referrer=')[1])
        assert 'utm_source=meta' in ref and 'utm_campaign=nexryde_driver_lagos_120251029169820507' in ref
    else:
        assert '/download' in loc
