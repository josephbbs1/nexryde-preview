"""
NEXRYDE "Estate Gate Codes" feature-demonstration banner.

Scene: Nigerian driver at the gate of a Lagos estate, holding his phone
showing the gate code clearly. Security guard is visible at the gate.

Output:
  /app/frontend/public/promo/nexryde-gatecode-banner.jpg     (1080x1350)
  /app/frontend/public/promo/nexryde-gatecode-banner.png
  /app/frontend/public/promo/nexryde-gatecode-banner-wide.jpg (1600x900)
  /app/frontend/public/promo/nexryde-gatecode-banner-wide.png
"""
import asyncio
import base64
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter
from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

import gen_launch_banner as glb

load_dotenv()

OUT_DIR = Path("/app/frontend/public/promo")
OUT_DIR.mkdir(parents=True, exist_ok=True)
SCENE_PATH = OUT_DIR / "_scene_gatecode.jpg"

SCENE_PROMPT = (
    "Cinematic editorial photograph at a Nigerian gated estate entrance in "
    "Lagos — a friendly Nigerian male ride-hailing driver sits in the driver's "
    "seat of a clean, modern silver sedan and holds up his smartphone towards "
    "the open window. On the bright phone screen a big green code is clearly "
    "visible: '4821'. Beside the car a uniformed Nigerian estate security "
    "guard in a navy-blue security uniform stands next to the boom gate, "
    "leaning slightly to check the phone with a friendly smile. In the "
    "background: a well-maintained estate entrance with a decorative signage "
    "wall and manicured palm trees. Warm late-afternoon sunlight. Mood: "
    "professional, safe, frictionless. Dark navy and neon-green color grading. "
    "4:5 portrait aspect ratio. Photorealistic, editorial photography style, "
    "shallow depth of field, tack-sharp on the phone screen and both faces. "
    "Absolutely no visible logos or brand names anywhere in the image."
)


async def generate_scene():
    if SCENE_PATH.exists():
        print(f"[scene] reusing {SCENE_PATH}")
        return
    api_key = os.getenv("EMERGENT_LLM_KEY")
    chat = (
        LlmChat(
            api_key=api_key,
            session_id="nexryde-gatecode-banner-scene",
            system_message="You are a professional editorial photographer.",
        )
        .with_model("gemini", "gemini-3.1-flash-image-preview")
        .with_params(modalities=["image", "text"])
    )
    _, images = await chat.send_message_multimodal_response(UserMessage(text=SCENE_PROMPT))
    if not images:
        raise RuntimeError("Nano Banana returned no image")
    SCENE_PATH.write_bytes(base64.b64decode(images[0]["data"]))
    print(f"[scene] saved {SCENE_PATH} ({SCENE_PATH.stat().st_size/1024:.1f} KB)")


def build_portrait():
    """
    LAYOUT (1080x1350):
      0-110     top bar — wordmark + "FEATURE" chip
      130-770   hero (640px)
      790-990   caption block
      1010-1270 QR card
      1290-1340 tagline strap
    """
    W, H = 1080, 1350
    canvas = Image.new("RGB", (W, H), glb.NAVY)

    # Background glow
    glow = Image.new("RGB", (W, H), glb.NAVY)
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-200, -300, W + 200, 700), fill=(16, 26, 45))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=100))
    canvas.paste(glow, (0, 0))

    # Hero
    HERO_Y = 130
    HERO_H = 640
    scene = Image.open(SCENE_PATH).convert("RGB")
    scene = glb.cover_resize(scene, (W, HERO_H))
    hero = glb.rounded_image(scene, radius=28)
    canvas.paste(hero, (0, HERO_Y))

    # Bottom gradient on hero
    grad = Image.new("RGBA", (W, HERO_H), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(grad)
    for i in range(200):
        alpha = int(255 * (i / 200) * 0.55)
        gdraw.rectangle((0, HERO_H - 200 + i, W, HERO_H - 200 + i + 1),
                        fill=(10, 14, 26, alpha))
    canvas.paste(grad, (0, HERO_Y), grad)

    draw = ImageDraw.Draw(canvas)

    # 1. Top bar — wordmark (left) + "FEATURE" chip (right)
    font_brand = glb.load_font(64, "display")
    nex_w = draw.textlength("NEX", font=font_brand)
    draw.text((60, 40), "NEX", font=font_brand, fill=glb.WHITE)
    draw.text((60 + nex_w, 40), "RYDE", font=font_brand, fill=glb.NEON)

    chip_text = "NEW FEATURE"
    font_chip = glb.load_font(22, "display_bold")
    ctw = draw.textlength(chip_text, font=font_chip)
    chip_h = 48
    chip_y = 50
    chip_box = (W - 60 - ctw - 44, chip_y, W - 60, chip_y + chip_h)
    glb.rounded_rect(draw, chip_box, radius=chip_h // 2, fill=glb.NEON)
    glb.draw_text_center(draw,
                         ((chip_box[0] + chip_box[2]) // 2, (chip_box[1] + chip_box[3]) // 2),
                         chip_text, font_chip, glb.NAVY)

    # 2. Caption block
    CAP_Y = 810
    font_h1 = glb.load_font(64, "display")
    glb.draw_text_center(draw, (W // 2, CAP_Y),
                         "NO MORE CALLS AT THE GATE", font_h1, glb.WHITE)

    font_h2 = glb.load_font(34, "display_bold")
    glb.draw_text_center(draw, (W // 2, CAP_Y + 74),
                         "Your estate code, auto-shared.", font_h2, glb.NEON)

    font_sub = glb.load_font(20, "body")
    glb.draw_text_center(draw, (W // 2, CAP_Y + 128),
                         "Scan to download NEXRYDE", font_sub, glb.GREY_300)

    # 3. QR card
    QR_TARGET = 240
    qr_img = glb.make_qr(target_size=QR_TARGET)
    qr_size = qr_img.size[0]
    qr_x = (W - qr_size) // 2
    qr_y = 1020
    card_pad = 18
    glb.rounded_rect(draw,
                     (qr_x - card_pad, qr_y - card_pad,
                      qr_x + qr_size + card_pad, qr_y + qr_size + card_pad),
                     radius=22, fill=glb.WHITE)
    canvas.paste(qr_img, (qr_x, qr_y))

    # 4. Bottom tagline
    font_tag = glb.load_font(20, "body_bold")
    tag = "SAVE CODE ONCE   |   DRIVER SEES IT AUTOMATICALLY   |   SHOWS IT TO SECURITY"
    glb.draw_text_center(draw, (W // 2, H - 30), tag, font_tag, glb.NEON)

    out_jpg = OUT_DIR / "nexryde-gatecode-banner.jpg"
    out_png = OUT_DIR / "nexryde-gatecode-banner.png"
    canvas.convert("RGB").save(out_jpg, "JPEG", quality=96, optimize=True, subsampling=0)
    canvas.convert("RGB").save(out_png, "PNG", optimize=True)
    print(f"[portrait] saved {out_jpg} ({out_jpg.stat().st_size/1024:.1f} KB)")
    print(f"[portrait] saved {out_png} ({out_png.stat().st_size/1024:.1f} KB)")


def build_landscape():
    W, H = 1600, 900
    canvas = Image.new("RGB", (W, H), glb.NAVY)
    PHOTO_W = 960

    scene = Image.open(SCENE_PATH).convert("RGB")
    hero = glb.cover_resize(scene, (PHOTO_W, H))
    canvas.paste(hero, (0, 0))

    fade = Image.new("RGBA", (240, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(fade)
    for i in range(240):
        alpha = int(255 * (i / 240))
        fd.rectangle((i, 0, i + 1, H), fill=(10, 14, 26, alpha))
    canvas.paste(fade, (PHOTO_W - 120, 0), fade)

    draw = ImageDraw.Draw(canvas)
    PX = PHOTO_W + 90

    # Wordmark
    font_brand = glb.load_font(72, "display")
    nex_w = draw.textlength("NEX", font=font_brand)
    draw.text((PX, 80), "NEX", font=font_brand, fill=glb.WHITE)
    draw.text((PX + nex_w, 80), "RYDE", font=font_brand, fill=glb.NEON)

    # Chip
    font_chip = glb.load_font(22, "display_bold")
    chip_text = "NEW FEATURE"
    ctw = draw.textlength(chip_text, font=font_chip)
    chip_box = (PX, 210, PX + ctw + 40, 210 + 48)
    glb.rounded_rect(draw, chip_box, radius=24, fill=glb.NEON)
    glb.draw_text_center(draw,
                         ((chip_box[0] + chip_box[2]) // 2, (chip_box[1] + chip_box[3]) // 2),
                         chip_text, font_chip, glb.NAVY)

    # Headline
    font_h1 = glb.load_font(58, "display")
    draw.text((PX, 290), "ESTATE GATE", font=font_h1, fill=glb.NEON)
    draw.text((PX, 362), "CODES.", font=font_h1, fill=glb.WHITE)

    font_h2 = glb.load_font(30, "display_bold")
    draw.text((PX, 458), "No more calls at the gate.", font=font_h2, fill=glb.WHITE)

    font_sub = glb.load_font(18, "body_bold")
    draw.text((PX, 510), "SAVE IT ONCE. DRIVER SEES IT.", font=font_sub, fill=glb.GREY_300)
    draw.text((PX, 536), "SHOWS IT TO SECURITY.", font=font_sub, fill=glb.GREY_300)

    # QR
    QR_TARGET = 240
    qr_img = glb.make_qr(target_size=QR_TARGET)
    qr_size = qr_img.size[0]
    qr_x = PX
    qr_y = H - qr_size - 90
    pad = 18
    glb.rounded_rect(draw,
                     (qr_x - pad, qr_y - pad, qr_x + qr_size + pad, qr_y + qr_size + pad),
                     radius=20, fill=glb.WHITE)
    canvas.paste(qr_img, (qr_x, qr_y))

    font_scan_h = glb.load_font(32, "display_bold")
    font_scan_s = glb.load_font(18, "body")
    scan_x = qr_x + qr_size + 48
    draw.text((scan_x, qr_y + 20), "Scan to install", font=font_scan_h, fill=glb.WHITE)
    draw.text((scan_x, qr_y + 72), "Download NEXRYDE and", font=font_scan_s, fill=glb.GREY_300)
    draw.text((scan_x, qr_y + 100), "save your gate code in", font=font_scan_s, fill=glb.GREY_300)
    draw.text((scan_x, qr_y + 128), "under 30 seconds.", font=font_scan_s, fill=glb.GREY_300)

    font_tag = glb.load_font(18, "body_bold")
    glb.draw_text_center(draw, (W // 2, H - 30),
                         "NEXRYDE   |   NIGERIA'S #1 DRIVER-FIRST RIDE-HAILING APP",
                         font_tag, glb.NEON)

    out_jpg = OUT_DIR / "nexryde-gatecode-banner-wide.jpg"
    out_png = OUT_DIR / "nexryde-gatecode-banner-wide.png"
    canvas.convert("RGB").save(out_jpg, "JPEG", quality=96, optimize=True, subsampling=0)
    canvas.convert("RGB").save(out_png, "PNG", optimize=True)
    print(f"[landscape] saved {out_jpg} ({out_jpg.stat().st_size/1024:.1f} KB)")
    print(f"[landscape] saved {out_png} ({out_png.stat().st_size/1024:.1f} KB)")


async def main():
    await generate_scene()
    build_portrait()
    build_landscape()
    print("\nDONE.")


if __name__ == "__main__":
    asyncio.run(main())
