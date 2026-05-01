"""
Generate a professional NEXRYDE "Now Live on Play Store" promotional banner.

Pipeline:
  1. Gemini Nano Banana generates a photoreal Nigerian driver+rider car scene
  2. qrcode renders a real scannable QR pointing to the Play Store
  3. Pillow composites the NEXRYDE logo, caption, QR, and Play Store badge
     on top of the hero image

Output: /app/frontend/public/promo/nexryde-launch-banner.jpg  (1080x1350, 4:5)
        /app/frontend/public/promo/nexryde-launch-banner-wide.jpg (1200x630, social)
"""
import asyncio
import base64
import os
from io import BytesIO
from pathlib import Path

import qrcode
from qrcode.constants import ERROR_CORRECT_H
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage
import requests

load_dotenv()

OUT_DIR = Path("/app/frontend/public/promo")
OUT_DIR.mkdir(parents=True, exist_ok=True)
SCENE_PATH = OUT_DIR / "_scene.jpg"

PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.nexryde.app"
ICON_URL = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/bsbdyixh_nexryde%20icon.jpeg"

# NEXRYDE brand colors
NAVY = (10, 14, 26)          # #0a0e1a
NAVY_CARD = (13, 20, 38)     # #0d1426
NEON = (74, 222, 128)        # #4ade80
NEON_DIM = (34, 197, 94)     # #22c55e
WHITE = (255, 255, 255)
GREY_300 = (209, 213, 219)
GREY_500 = (107, 114, 128)


# ------------------------------------------------------------------ STEP 1: scene
SCENE_PROMPT = (
    "Cinematic editorial photograph — Nigerian ride-hailing driver behind the wheel "
    "of a clean, modern dark-grey sedan, smiling warmly. In the back seat, a "
    "well-dressed young Nigerian woman in a stylish ankara print top looks at her "
    "smartphone, relaxed and smiling. Shot from slightly above and to the side, "
    "showing both driver (front-left) and passenger (back-right) clearly. Through "
    "the windows, blurred Lagos city street at dusk with warm golden streetlights "
    "and the soft glow of other cars. Mood: professional, safe, friendly, "
    "modern Nigerian urban mobility. Dark navy and neon-green color grading, "
    "shallow depth of field, 4:5 portrait aspect ratio, high resolution, "
    "photorealistic, tack-sharp on faces, professional editorial photography. "
    "No visible logos, no text anywhere in the image."
)


async def generate_scene():
    if SCENE_PATH.exists():
        print(f"[scene] reusing {SCENE_PATH}")
        return
    api_key = os.getenv("EMERGENT_LLM_KEY")
    chat = (
        LlmChat(
            api_key=api_key,
            session_id="nexryde-banner-scene",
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


# ------------------------------------------------------------------ STEP 2: qr
def make_qr(target_size=520):
    """Generate a QR at exact target size via box_size (no lossy resize)."""
    # First build a probe QR to learn the module count, then rebuild with the
    # correct box_size so final pixel size ≈ target_size.
    probe = qrcode.QRCode(error_correction=ERROR_CORRECT_H, box_size=1, border=2)
    probe.add_data(PLAY_STORE_URL)
    probe.make(fit=True)
    modules = probe.modules_count + 2 * probe.border  # total grid size
    box = max(4, target_size // modules)

    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_H, box_size=box, border=2)
    qr.add_data(PLAY_STORE_URL)
    qr.make(fit=True)
    img = qr.make_image(fill_color=NAVY, back_color=WHITE).convert("RGB")
    size = img.size[0]

    # Overlay the NEXRYDE icon in the center (error correction H tolerates ~30%)
    icon_size = int(size * 0.16)
    icon = fetch_icon(icon_size)
    icon_w, icon_h = icon.size
    pad = 10
    pad_box = Image.new("RGB", (icon_w + pad * 2, icon_h + pad * 2), WHITE)
    pad_box.paste(icon, (pad, pad), icon if icon.mode == "RGBA" else None)
    cx = (size - pad_box.width) // 2
    cy = (size - pad_box.height) // 2
    img.paste(pad_box, (cx, cy))
    return img


def fetch_icon(size):
    r = requests.get(ICON_URL, timeout=20)
    r.raise_for_status()
    icon = Image.open(BytesIO(r.content)).convert("RGBA")
    icon = icon.resize((size, size), Image.LANCZOS)
    # Round corners
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size, size), radius=size // 5, fill=255)
    rounded = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    rounded.paste(icon, (0, 0), mask)
    return rounded


# ------------------------------------------------------------------ STEP 3: text helpers
def load_font(size, bold=False):
    # Try common system fonts (DejaVu is bundled on most Linux images)
    candidates = (
        ["/usr/share/fonts/truetype/dejavu/DejaVu-Sans-Bold.ttf",
         "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]
        if bold else
        ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]
    )
    for c in candidates:
        if Path(c).exists():
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def draw_text_center(draw, xy, text, font, fill, stroke=None, stroke_width=0):
    x, y = xy
    bbox = draw.textbbox((0, 0), text, font=font)
    w = bbox[2] - bbox[0]
    h = bbox[3] - bbox[1]
    draw.text((x - w // 2, y - h // 2 - bbox[1]), text, font=font, fill=fill,
              stroke_width=stroke_width, stroke_fill=stroke)


def draw_text_left(draw, xy, text, font, fill):
    draw.text(xy, text, font=font, fill=fill)


def rounded_rect(draw, box, radius, fill=None, outline=None, width=0):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


# ------------------------------------------------------------------ STEP 4: build 1080x1350 portrait banner
def build_portrait():
    W, H = 1080, 1350
    canvas = Image.new("RGB", (W, H), NAVY)

    # Subtle radial glow bg
    glow = Image.new("RGB", (W, H), NAVY)
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-200, -300, W + 200, 700), fill=(16, 26, 45))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=100))
    canvas.paste(glow, (0, 0))

    # Load hero scene
    scene = Image.open(SCENE_PATH).convert("RGB")
    # Crop/cover to 1080x820 (upper 60%)
    scene = cover_resize(scene, (W, 820))
    # Round top corners after 50px from top (padding)
    hero_y = 150
    hero = rounded_image(scene, radius=28)
    canvas.paste(hero, (0, hero_y))

    # Dark gradient overlay at bottom of hero for text legibility
    grad = Image.new("RGBA", (W, 820), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(grad)
    for i in range(300):
        alpha = int(255 * (i / 300) * 0.7)
        gdraw.rectangle((0, 820 - 300 + i, W, 820 - 300 + i + 1), fill=(10, 14, 26, alpha))
    canvas.paste(grad, (0, hero_y), grad)

    # TOP BAR — logo + brand
    draw = ImageDraw.Draw(canvas)
    # icon
    icon = fetch_icon(84)
    canvas.paste(icon, (50, 38), icon)
    # wordmark — manually render NEX (white) RYDE (neon)
    font_brand = load_font(58, bold=True)
    nex_text = "NEX"
    ryde_text = "RYDE"
    nex_w = draw.textlength(nex_text, font=font_brand)
    draw_text_left(draw, (150, 55), nex_text, font_brand, WHITE)
    draw_text_left(draw, (150 + nex_w, 55), ryde_text, font_brand, NEON)

    # "NOW LIVE" chip on top right
    chip_text = "NOW LIVE"
    font_chip = load_font(22, bold=True)
    ctw = draw.textlength(chip_text, font=font_chip)
    chip_box = (W - 50 - ctw - 40, 55, W - 50, 55 + 44)
    rounded_rect(draw, chip_box, radius=22, fill=NEON)
    draw_text_center(draw, ((chip_box[0] + chip_box[2]) // 2, (chip_box[1] + chip_box[3]) // 2),
                     chip_text, font_chip, NAVY)

    # CAPTION — below hero
    caption_y = hero_y + 820 + 50   # = 1020
    font_caption_1 = load_font(58, bold=True)
    font_caption_2 = load_font(38, bold=True)

    # Line 1: "NEXRYDE is now LIVE"
    draw_text_center(draw, (W // 2, caption_y), "NEXRYDE is now LIVE", font_caption_1, WHITE)
    # Line 2: "on Google Play Store"
    draw_text_center(draw, (W // 2, caption_y + 60), "on Google Play Store", font_caption_2, NEON)

    # CTA sub-caption
    font_sub = load_font(24)
    draw_text_center(draw, (W // 2, caption_y + 110),
                     "Scan the code below to download now", font_sub, GREY_300)

    # QR section
    qr_size = 400
    qr_img = make_qr(target_size=qr_size)
    qr_size = qr_img.size[0]   # use actual size after generation
    qr_x = (W - qr_size) // 2
    qr_y = caption_y + 160
    # White card behind QR
    card_pad = 22
    rounded_rect(draw,
                 (qr_x - card_pad, qr_y - card_pad, qr_x + qr_size + card_pad, qr_y + qr_size + card_pad),
                 radius=24, fill=WHITE)
    canvas.paste(qr_img, (qr_x, qr_y))

    # Tagline at bottom
    font_tag = load_font(20, bold=True)
    tag = "RIDE SMART.  RIDE SAFE.  —  0% COMMISSION.  20 FREE TRIPS."
    draw_text_center(draw, (W // 2, H - 40), tag, font_tag, NEON_DIM)

    out = OUT_DIR / "nexryde-launch-banner.jpg"
    canvas.convert("RGB").save(out, "JPEG", quality=96, optimize=True, subsampling=0)
    png_out = OUT_DIR / "nexryde-launch-banner.png"
    canvas.convert("RGB").save(png_out, "PNG", optimize=True)
    print(f"[portrait] saved {out} ({out.stat().st_size/1024:.1f} KB)  [{W}x{H}]")
    print(f"[portrait] saved {png_out} ({png_out.stat().st_size/1024:.1f} KB)  [{W}x{H}]")


# ------------------------------------------------------------------ STEP 5: 1200x630 landscape variant
def build_landscape():
    W, H = 1200, 630
    canvas = Image.new("RGB", (W, H), NAVY)

    # Left: hero scene
    scene = Image.open(SCENE_PATH).convert("RGB")
    hero = cover_resize(scene, (720, H))
    canvas.paste(hero, (0, 0))
    # Gradient fade on right edge of photo -> navy
    fade = Image.new("RGBA", (200, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(fade)
    for i in range(200):
        alpha = int(255 * (i / 200))
        fd.rectangle((i, 0, i + 1, H), fill=(10, 14, 26, alpha))
    canvas.paste(fade, (520, 0), fade)

    draw = ImageDraw.Draw(canvas)

    # Right panel content (from x=720)
    PX = 760
    icon = fetch_icon(60)
    canvas.paste(icon, (PX, 55), icon)
    font_brand = load_font(42, bold=True)
    nex_w = draw.textlength("NEX", font=font_brand)
    draw_text_left(draw, (PX + 72, 65), "NEX", font_brand, WHITE)
    draw_text_left(draw, (PX + 72 + nex_w, 65), "RYDE", font_brand, NEON)

    # Chip
    font_chip = load_font(18, bold=True)
    chip_text = "NOW LIVE ON PLAY STORE"
    ctw = draw.textlength(chip_text, font=font_chip)
    chip_box = (PX, 150, PX + ctw + 30, 150 + 34)
    rounded_rect(draw, chip_box, radius=17, fill=NEON)
    draw_text_center(draw, ((chip_box[0] + chip_box[2]) // 2, (chip_box[1] + chip_box[3]) // 2),
                     chip_text, font_chip, NAVY)

    # Headline
    font_headline = load_font(40, bold=True)
    draw_text_left(draw, (PX, 210), "Download NEXRYDE", font_headline, WHITE)
    draw_text_left(draw, (PX, 260), "right now.", font_headline, NEON)

    # Sub
    font_sub = load_font(18)
    draw_text_left(draw, (PX, 325),
                   "0% commission • 20 free trips", font_sub, GREY_300)
    draw_text_left(draw, (PX, 350),
                   "12 safety features • Nationwide", font_sub, GREY_300)

    # QR + card
    qr_size = 220
    qr_img = make_qr(target_size=qr_size)
    qr_size = qr_img.size[0]
    qr_x = PX
    qr_y = 410
    card_pad = 14
    rounded_rect(draw,
                 (qr_x - card_pad, qr_y - card_pad, qr_x + qr_size + card_pad, qr_y + qr_size + card_pad),
                 radius=14, fill=WHITE)
    canvas.paste(qr_img, (qr_x, qr_y))

    # "Scan to install"
    font_scan_title = load_font(18, bold=True)
    font_scan_sub = load_font(14)
    draw_text_left(draw, (qr_x + qr_size + 30, qr_y + 30),
                   "Scan to install", font_scan_title, WHITE)
    draw_text_left(draw, (qr_x + qr_size + 30, qr_y + 60),
                   "Point your camera at the code", font_scan_sub, GREY_300)
    draw_text_left(draw, (qr_x + qr_size + 30, qr_y + 80),
                   "— opens Play Store instantly.", font_scan_sub, GREY_300)

    out = OUT_DIR / "nexryde-launch-banner-wide.jpg"
    canvas.convert("RGB").save(out, "JPEG", quality=92, optimize=True)
    print(f"[landscape] saved {out} ({out.stat().st_size/1024:.1f} KB)  [{W}x{H}]")


# ------------------------------------------------------------------ utilities
def cover_resize(img, target):
    tw, th = target
    iw, ih = img.size
    scale = max(tw / iw, th / ih)
    nw, nh = int(iw * scale), int(ih * scale)
    img = img.resize((nw, nh), Image.LANCZOS)
    left = (nw - tw) // 2
    top = (nh - th) // 2
    return img.crop((left, top, left + tw, top + th))


def rounded_image(img, radius):
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *img.size), radius=radius, fill=255)
    out = Image.new("RGB", img.size, NAVY)
    out.paste(img, (0, 0), mask)
    return out


async def main():
    await generate_scene()
    build_portrait()
    build_landscape()
    print("\nDONE.  Files:")
    for p in sorted(OUT_DIR.glob("nexryde-launch-banner*.jpg")):
        print(f"  - {p}  ({p.stat().st_size/1024:.1f} KB)")


if __name__ == "__main__":
    asyncio.run(main())
