"""
NEXRYDE SEO Blog-Post Generator.

Usage:
    cd /app/backend
    python gen_blog_post.py "topic / target keyword cluster"
    python gen_blog_post.py "How to become a NEXRYDE driver in Lagos" --slug become-a-nexryde-driver-lagos

What it does:
    1. Prompts Claude Sonnet 4.5 to write a ~1,500-1,800 word SEO-optimized
       blog post in NEXRYDE's exact block format (the same schema the live
       website renders), with title, excerpt, SEO meta, tags, keywords, FAQ.
    2. Generates 3 hero-level photoreal images via Nano Banana and saves them
       to /app/frontend/public/blog/<slug>/  with SEO-optimized alt text.
    3. Writes the generated post as a standalone JS snippet to
       /app/backend/generated_posts/<slug>.js  for your review.

To publish a post:
    Open the generated file, copy the exported object, paste it into the
    BLOG_POSTS array in /app/frontend/src/data/blog.js, then run
    `python gen_sitemap.py` to refresh the sitemap.
"""
import argparse
import asyncio
import base64
import json
import os
import re
from pathlib import Path

from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

load_dotenv()

OUTPUT_DIR = Path("/app/backend/generated_posts")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

IMG_ROOT = Path("/app/frontend/public/blog")


def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")[:80]


SYSTEM_PROMPT = """You are a senior SEO content strategist and copywriter for NEXRYDE — Nigeria's #1 driver-first ride-hailing app. NEXRYDE launched May 1, 2026 on Google Play Store. Key facts you must weave naturally into every post:

- 0% commission forever for drivers (vs. 15-25% on Bolt, Uber, inDrive, Rida)
- 20 Free Trips onboarding: new drivers complete first 20 trips 100% commission-free; automatic 7-day extension if not finished in time
- 62 total features across 9 tiers (Core rides, Earnings, Safety, Security, Legal, Emergency, Convenience, Community, Financial)
- 12 dedicated safety features: Biometric Trip Lock, Silent Danger Mode, Panic Shake, Trip Witness, Police Connect, Black Box Recording, Anti-Robbery Mode, Face Match, Account Fortress, Biometric Withdrawal, Ghost Driver Protection, SIM Protection
- Wallet-as-bank: Send money, pay bills, buy airtime, earn interest, Earnings Vault
- Anti-Surge Protection, Salary Mode guaranteed minimums, NEXRYDE Score reputation system, Black Shield legal protection for drivers
- Voice Booking (Nigeria's first AI-powered voice assistant)
- Available in all 36 states + FCT, Nigerian-built
- Play Store link: https://play.google.com/store/apps/details?id=com.nexryde.app
- Contact link: /contact    Features page: /features    Safety: /safety    App smart-link: /app

Write in clear, persuasive, SEO-savvy English. Target Nigerian readers but keep the tone professional. Every post must include at least 3 internal links to /features, /safety, /download, /app, /contact, or /blog.

Your writing must:
- Lead with a strong, keyword-rich opening paragraph ("lead" block)
- Use 2-4 H2 sections and 1-3 H3 sub-sections
- Include at least one ol (numbered list) or ul (bulleted list)
- Include 3 image placeholders at meaningful breaks in the content
- End with a "cta" block (Play Store + secondary internal link) and an FAQ block with 5-7 questions
- Be 1500-1800 words total
- Use concrete numbers, specific city/location names, and real competitor comparisons where relevant

RETURN VALID JSON ONLY — no markdown, no code fences, no commentary outside the JSON."""


USER_PROMPT_TEMPLATE = """Write a complete NEXRYDE blog post on this topic:

TOPIC: {topic}

Return a single JSON object with this EXACT schema. Every field is required:

{{
  "slug": "url-friendly-slug-with-hyphens-max-80-chars",
  "title": "Full blog post title, 60-80 chars, keyword-rich, compelling",
  "excerpt": "2-3 sentence hook that appears on the blog list page and in social previews. 180-260 chars.",
  "category": "One of: Company News, Driver Guides, Rider Guides, Safety, Earnings, Features, City Spotlights",
  "readMinutes": 8,
  "tags": ["10-15 lowercase tags, each a real keyword someone would search"],
  "seo": {{
    "title": "60-70 char SEO title tag (can differ slightly from blog title)",
    "description": "150-160 char meta description with primary keyword near the start",
    "keywords": ["12-20 target keywords and long-tail variants"]
  }},
  "heroAlt": "Detailed, keyword-rich alt text for the hero image (about 130 chars)",
  "images": [
    {{"stem": "hero", "prompt": "Detailed Nano Banana image generation prompt for the hero image — photoreal, Nigerian setting, specific scene, lighting, mood, composition, no text, no logos", "alt": "SEO alt text for hero"}},
    {{"stem": "inline-1", "prompt": "Detailed image prompt for the 2nd image", "alt": "SEO alt text"}},
    {{"stem": "inline-2", "prompt": "Detailed image prompt for the 3rd image", "alt": "SEO alt text"}}
  ],
  "body": [
    {{"type": "lead", "text": "Strong opening paragraph, 2-4 sentences with primary keyword"}},
    {{"type": "p", "text": "Regular body paragraph. Supports inline HTML like <strong>, <a href=\\"/features\\">features page</a>"}},
    {{"type": "h2", "text": "H2 section title — keyword rich"}},
    {{"type": "p", "text": "..."}},
    {{"type": "image", "ref": "hero"}},
    {{"type": "h3", "text": "H3 sub-section"}},
    {{"type": "ul", "items": ["item 1", "item 2", "item 3"]}},
    {{"type": "ol", "items": ["step 1 — can include <strong>bold</strong>", "step 2", "step 3"]}},
    {{"type": "image", "ref": "inline-1"}},
    {{"type": "h2", "text": "Another H2"}},
    {{"type": "p", "text": "..."}},
    {{"type": "image", "ref": "inline-2"}},
    {{"type": "h2", "text": "Final H2"}},
    {{"type": "p", "text": "..."}},
    {{"type": "cta", "heading": "CTA headline", "text": "1-2 sentence CTA body",
      "primary": {{"label": "Download on Play Store", "href": "PLAY_STORE"}},
      "secondary": {{"label": "Explore All 62 Features", "href": "/features"}}
    }},
    {{"type": "faq", "items": [
      {{"q": "Question 1?", "a": "Answer with specific NEXRYDE details"}},
      {{"q": "Question 2?", "a": "Answer"}},
      {{"q": "Question 3?", "a": "Answer"}},
      {{"q": "Question 4?", "a": "Answer"}},
      {{"q": "Question 5?", "a": "Answer"}}
    ]}}
  ]
}}

IMPORTANT:
- The "body" array must use "image" blocks with "ref" matching one of the stems in "images"
- Body length should total 1500-1800 words (count the "text" fields)
- Use the Play Store URL placeholder "PLAY_STORE" in the cta.primary.href, NOT the full URL
- Escape quotes inside strings with backslash"""


async def generate_post_json(
    topic: str,
    model_chain=(("anthropic", "claude-sonnet-4-5-20250929"),
                 ("openai",    "gpt-5"),
                 ("openai",    "gpt-4.1")),
) -> dict:
    """Try each provider/model in the chain; retry each up to 3 times with backoff."""
    api_key = os.getenv("EMERGENT_LLM_KEY")
    prompt = USER_PROMPT_TEMPLATE.format(topic=topic)

    last_err = None
    for provider, model in model_chain:
        print(f"   → Trying {provider}/{model} ...")
        for attempt in range(3):
            try:
                chat = (
                    LlmChat(
                        api_key=api_key,
                        session_id=f"nexryde-blog-{slugify(topic)}-{provider}-{attempt}",
                        system_message=SYSTEM_PROMPT,
                    )
                    .with_model(provider, model)
                )
                raw = await chat.send_message(UserMessage(text=prompt))
                cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw.strip(), flags=re.MULTILINE)
                return json.loads(cleaned)
            except Exception as e:
                last_err = e
                wait = 10 * (attempt + 1)
                print(f"   ⚠  {provider}/{model} attempt {attempt+1} failed: {type(e).__name__}. Retry in {wait}s...")
                await asyncio.sleep(wait)
    raise RuntimeError(f"All LLM models failed. Last error: {last_err}")


async def generate_image(stem: str, prompt: str, out_dir: Path) -> str:
    api_key = os.getenv("EMERGENT_LLM_KEY")
    chat = (
        LlmChat(
            api_key=api_key,
            session_id=f"nexryde-blog-img-{stem}",
            system_message="You are a professional editorial photographer.",
        )
        .with_model("gemini", "gemini-3.1-flash-image-preview")
        .with_params(modalities=["image", "text"])
    )
    _, images = await chat.send_message_multimodal_response(UserMessage(text=prompt))
    if not images:
        raise RuntimeError(f"No image returned for {stem}")
    mime = images[0].get("mime_type", "image/png")
    ext = "jpg" if "jpeg" in mime or "jpg" in mime else "png"
    path = out_dir / f"{stem}.{ext}"
    path.write_bytes(base64.b64decode(images[0]["data"]))
    print(f"   [img] {stem:20s} → {path}  ({path.stat().st_size/1024:.1f} KB)")
    return f"/blog/{out_dir.name}/{stem}.{ext}"


def apply_image_paths(post: dict, resolved: dict):
    """Replace each {type: 'image', ref: 'xxx'} block with the real src/alt."""
    # Set hero on top-level
    post["heroImage"] = resolved[post["images"][0]["stem"]]
    # Replace in-body image blocks
    new_body = []
    for block in post["body"]:
        if block.get("type") == "image" and "ref" in block:
            img_meta = next((i for i in post["images"] if i["stem"] == block["ref"]), None)
            if img_meta:
                new_body.append({
                    "type": "image",
                    "src": resolved[img_meta["stem"]],
                    "alt": img_meta["alt"],
                    "caption": block.get("caption", ""),
                })
                continue
        new_body.append(block)
    post["body"] = new_body
    # Remove the transient images[] — not needed at runtime
    del post["images"]
    # Add static fields
    post["author"] = "NEXRYDE Editorial"
    post["authorRole"] = "Staff"
    from datetime import datetime, timezone
    post["publishedAt"] = datetime.now(timezone.utc).isoformat()


def render_js(post: dict) -> str:
    """Export the post as a standalone JS snippet ready to paste into blog.js."""
    body = json.dumps(post, indent=2, ensure_ascii=False)
    return (
        "// Generated by gen_blog_post.py — review, then paste the object below\n"
        "// into the BLOG_POSTS array in /app/frontend/src/data/blog.js\n\n"
        "export const post = "
        + body
        + ";\n"
    )


async def run(topic: str, slug_override: str | None):
    print(f"\n🧠 Generating blog post for topic: {topic!r}\n")
    post = await generate_post_json(topic)
    if slug_override:
        post["slug"] = slugify(slug_override)

    slug = post["slug"]
    print(f"   ✓ Got structured post  (slug: {slug}, {len(post['body'])} body blocks)")

    # Generate images
    img_dir = IMG_ROOT / slug
    img_dir.mkdir(parents=True, exist_ok=True)
    resolved = {}
    img_tasks = [generate_image(i["stem"], i["prompt"], img_dir) for i in post["images"]]
    paths = await asyncio.gather(*img_tasks)
    for meta, path in zip(post["images"], paths):
        resolved[meta["stem"]] = path

    apply_image_paths(post, resolved)

    # Write JS snippet
    out_file = OUTPUT_DIR / f"{slug}.js"
    out_file.write_text(render_js(post), encoding="utf-8")
    print(f"\n✅ Saved: {out_file}")
    print(f"   Images: {img_dir}/")
    print(f"\n📋 Next steps:")
    print(f"   1. Open {out_file}")
    print(f"   2. Copy the object into BLOG_POSTS in /app/frontend/src/data/blog.js")
    print(f"   3. Run: python gen_sitemap.py")
    print(f"   4. Visit /blog/{slug} to preview\n")


def main():
    ap = argparse.ArgumentParser(description="Generate an SEO blog post for NEXRYDE")
    ap.add_argument("topic", help="Topic / target keyword cluster")
    ap.add_argument("--slug", dest="slug", help="Override the auto-generated slug", default=None)
    args = ap.parse_args()
    asyncio.run(run(args.topic, args.slug))


if __name__ == "__main__":
    main()
