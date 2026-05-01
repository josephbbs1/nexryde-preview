"""
One-shot script: generate SEO-optimized hero + in-content images for the
NEXRYDE launch blog post using Gemini Nano Banana.

Run once:
    cd /app/backend && python gen_blog_images.py

Output dir: /app/frontend/public/blog/nexryde-launch/
"""
import asyncio
import base64
import os
from pathlib import Path
from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

load_dotenv()

OUTPUT_DIR = Path("/app/frontend/public/blog/nexryde-launch")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Each tuple: (filename_stem, prompt)
IMAGES = [
    (
        "hero",
        (
            "Cinematic hero image for a Nigerian ride-hailing app launch. "
            "A confident Nigerian male driver in a clean white button-down shirt is standing beside "
            "a modern silver Toyota Corolla in Lagos, Nigeria at golden hour. The Lagos skyline with "
            "Third Mainland Bridge is blurred in the background. A smartphone on the dashboard shows "
            "a bright neon-green ride-hailing app interface. Overall mood: optimistic, professional, "
            "technology-driven. Dark navy and neon-green color accents. Photo-realistic, "
            "high-resolution, 16:9 aspect ratio, sharp focus, professional editorial photography, "
            "natural lighting, depth of field. No visible logos on the car."
        ),
    ),
    (
        "driver-earnings",
        (
            "Close-up photo-realistic image of a smiling Nigerian male driver in his late 30s "
            "counting Nigerian Naira cash inside his car, with a smartphone on the dashboard "
            "displaying a neon-green earnings dashboard showing '100% KEPT' and 'NGN 45,250'. "
            "Warm afternoon sunlight, shallow depth of field. Mood: triumphant, empowered, "
            "proud. Editorial lifestyle photography style, dark navy and neon-green color palette. "
            "16:9 aspect ratio, high resolution."
        ),
    ),
    (
        "rider-safety",
        (
            "Photo-realistic image of a young Nigerian woman passenger in her 20s sitting in the "
            "back seat of a clean modern car, smiling confidently while looking at her smartphone "
            "which displays a ride-hailing safety screen with a large red SOS button, driver verification "
            "checkmark, and live trip tracking map of Lagos. Soft evening city lights through the window. "
            "Mood: safe, reassured, modern. Editorial photography style, dark navy and neon-green "
            "accent colors. 16:9 aspect ratio, high resolution."
        ),
    ),
    (
        "vs-competitors",
        (
            "Abstract conceptual graphic for a ride-hailing comparison article. A glowing neon-green "
            "checkmark stands tall on the left side against three faded grey question marks on the right, "
            "over a dark navy background with subtle grid lines and a stylized map of Nigeria in the "
            "background. Minimalist futuristic tech aesthetic. Sharp geometric composition, 16:9 aspect "
            "ratio, high resolution. No text."
        ),
    ),
]


async def generate_one(stem: str, prompt: str) -> str:
    api_key = os.getenv("EMERGENT_LLM_KEY")
    chat = (
        LlmChat(
            api_key=api_key,
            session_id=f"nexryde-blog-{stem}",
            system_message="You are a professional editorial photographer and digital illustrator.",
        )
        .with_model("gemini", "gemini-3.1-flash-image-preview")
        .with_params(modalities=["image", "text"])
    )
    msg = UserMessage(text=prompt)
    _, images = await chat.send_message_multimodal_response(msg)

    if not images:
        print(f"[{stem}] FAILED — no image returned")
        return ""

    img = images[0]
    mime = img.get("mime_type", "image/png")
    ext = "jpg" if "jpeg" in mime or "jpg" in mime else "png"
    out = OUTPUT_DIR / f"{stem}.{ext}"
    out.write_bytes(base64.b64decode(img["data"]))
    size_kb = out.stat().st_size / 1024
    print(f"[{stem}] OK — {out} ({size_kb:.1f} KB)")
    return str(out)


async def main():
    results = await asyncio.gather(
        *(generate_one(stem, prompt) for stem, prompt in IMAGES),
        return_exceptions=True,
    )
    for r in results:
        if isinstance(r, Exception):
            print(f"ERROR: {r}")


if __name__ == "__main__":
    asyncio.run(main())
