"""
Regenerate /app/frontend/public/sitemap.xml and robots.txt.

Parses blog post slugs straight from /app/frontend/src/data/blog.js so the
sitemap always reflects the current catalog. Run after any new blog post:

    cd /app/backend && python gen_sitemap.py
"""
import re
import subprocess
from datetime import datetime
from pathlib import Path

SITE_URL = "https://nexryde-preview.emergent.host"
PUBLIC_DIR = Path("/app/frontend/public")
BLOG_DATA = Path("/app/frontend/src/data/blog.js")

# Static routes — keep in sync with App.js <Route> definitions.
# Higher priority + more-frequent changefreq for conversion-critical pages.
STATIC_ROUTES = [
    ("/",             "daily",   "1.0"),
    ("/download",     "weekly",  "0.9"),
    ("/features",     "weekly",  "0.9"),
    ("/safety",       "monthly", "0.8"),
    ("/how-it-works", "monthly", "0.8"),
    ("/about",        "monthly", "0.7"),
    ("/blog",         "daily",   "0.9"),
    ("/contact",      "yearly",  "0.5"),
]

# Path (or extensionless URL) -> blog-post metadata, parsed from blog.js.
SLUG_RE = re.compile(r'slug:\s*"([^"]+)"')
DATE_RE = re.compile(r'publishedAt:\s*"([^"]+)"')
HERO_RE = re.compile(r'heroImage:\s*"([^"]+)"')
TITLE_RE = re.compile(r'title:\s*\n?\s*"([^"]+)"')


def parse_posts():
    """Extract slug, publishedAt, heroImage, title per post from blog.js."""
    content = BLOG_DATA.read_text()
    # Split into per-post chunks on `{ slug:` boundaries
    chunks = re.split(r'\n\s*\{\s*\n\s*slug:', content)
    posts = []
    for chunk in chunks[1:]:
        chunk = "slug:" + chunk
        slug = SLUG_RE.search(chunk)
        date = DATE_RE.search(chunk)
        hero = HERO_RE.search(chunk)
        title = TITLE_RE.search(chunk)
        if slug and date:
            posts.append({
                "slug": slug.group(1),
                "date": date.group(1),
                "hero": hero.group(1) if hero else None,
                "title": title.group(1) if title else slug.group(1),
            })
    return posts


def xml_url(loc, lastmod, changefreq, priority, image=None, image_title=None):
    img_xml = ""
    if image:
        img_xml = (
            "\n    <image:image>"
            f"\n      <image:loc>{image}</image:loc>"
            + (f"\n      <image:title>{escape(image_title)}</image:title>" if image_title else "")
            + "\n    </image:image>"
        )
    return (
        "  <url>\n"
        f"    <loc>{loc}</loc>\n"
        f"    <lastmod>{lastmod}</lastmod>\n"
        f"    <changefreq>{changefreq}</changefreq>\n"
        f"    <priority>{priority}</priority>"
        f"{img_xml}\n"
        "  </url>"
    )


def escape(s: str) -> str:
    return (s.replace("&", "&amp;").replace("<", "&lt;")
             .replace(">", "&gt;").replace('"', "&quot;"))


def main():
    today = datetime.utcnow().strftime("%Y-%m-%d")
    posts = parse_posts()

    urls = []
    # Static pages
    for path, cf, prio in STATIC_ROUTES:
        urls.append(xml_url(f"{SITE_URL}{path}", today, cf, prio))
    # Blog posts
    for p in posts:
        lastmod = p["date"][:10]  # ISO date prefix
        image = f"{SITE_URL}{p['hero']}" if p["hero"] else None
        urls.append(xml_url(
            f"{SITE_URL}/blog/{p['slug']}",
            lastmod, "weekly", "0.8",
            image=image, image_title=p["title"],
        ))

    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset\n'
        '    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
        '    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )
    (PUBLIC_DIR / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    print(f"[sitemap] wrote {len(STATIC_ROUTES)} static + {len(posts)} blog URLs "
          f"→ {PUBLIC_DIR / 'sitemap.xml'}")

    # robots.txt
    robots = (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /api/\n"
        "\n"
        f"Sitemap: {SITE_URL}/sitemap.xml\n"
    )
    (PUBLIC_DIR / "robots.txt").write_text(robots, encoding="utf-8")
    print(f"[robots]  wrote {PUBLIC_DIR / 'robots.txt'}")

    # Pre-render per-post OG HTML files so social previews (WhatsApp, Facebook,
    # Twitter, iMessage, Slack) show the correct image/title/description for
    # each blog post instead of the default homepage preview.
    script = Path("/app/frontend/scripts/prerender-blog-og.mjs")
    if script.exists():
        try:
            result = subprocess.run(
                ["node", str(script)],
                cwd="/app/frontend",
                capture_output=True, text=True, timeout=30,
            )
            # Print only the ✔ summary line to keep output clean
            for line in (result.stdout + result.stderr).splitlines():
                if "wrote" in line or "rendered" in line.lower() or line.startswith("✔"):
                    print(line)
        except Exception as e:
            print(f"[og] ⚠  pre-render script failed: {e}")


if __name__ == "__main__":
    main()
