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
FONT_DIR = Path(__file__).parent / "fonts"

# Unbounded is the NEXRYDE brand display font (Google Fonts)
FONT_MAP = {
    "display":      FONT_DIR / "Unbounded-Black.ttf",    # big captions, headlines
    "display_bold": FONT_DIR / "Unbounded-Bold.ttf",     # medium-weight display
    "body_bold":    FONT_DIR / "Unbounded-Bold.ttf",     # bold body (same family)
    "body":         FONT_DIR / "Unbounded-Medium.ttf",   # regular body
}


def load_font(size, weight="display"):
    """Load a NEXRYDE brand font. Falls back to default only if file missing."""
    path = FONT_MAP.get(weight)
    if path and path.exists():
        return ImageFont.truetype(str(path), size)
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
    """
    LAYOUT PLAN (1080 x 1350, nothing overlaps):
        0-110     Top bar   : wordmark + NOW LIVE chip
        130-770   Hero photo: 640px tall (driver + rider scene)
        790-980   Caption   : headline + sub-headline + scan hint
        1000-1260 QR card   : 240px QR + 18px white padding on each side
        1290-1340 Tagline   : RIDE SMART | RIDE SAFE | 0% COMMISSION | 20 FREE TRIPS
    """
    W, H = 1080, 1350
    canvas = Image.new("RGB", (W, H), NAVY)

    # Subtle radial glow bg
    glow = Image.new("RGB", (W, H), NAVY)
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-200, -300, W + 200, 700), fill=(16, 26, 45))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=100))
    canvas.paste(glow, (0, 0))

    # HERO PHOTO
    HERO_Y = 130
    HERO_H = 640
    scene = Image.open(SCENE_PATH).convert("RGB")
    scene = cover_resize(scene, (W, HERO_H))
    hero = rounded_image(scene, radius=28)
    canvas.paste(hero, (0, HERO_Y))

    # Subtle bottom gradient on hero for visual blending
    grad = Image.new("RGBA", (W, HERO_H), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(grad)
    for i in range(200):
        alpha = int(255 * (i / 200) * 0.55)
        gdraw.rectangle((0, HERO_H - 200 + i, W, HERO_H - 200 + i + 1),
                        fill=(10, 14, 26, alpha))
    canvas.paste(grad, (0, HERO_Y), grad)

    draw = ImageDraw.Draw(canvas)

    # 1. TOP BAR — wordmark (left) + NOW LIVE chip (right)
    font_brand = load_font(64, "display")
    nex_w = draw.textlength("NEX", font=font_brand)
    ryde_w = draw.textlength("RYDE", font=font_brand)
    total_brand_w = nex_w + ryde_w
    brand_x = 60
    brand_y = 40
    draw_text_left(draw, (brand_x, brand_y), "NEX", font_brand, WHITE)
    draw_text_left(draw, (brand_x + nex_w, brand_y), "RYDE", font_brand, NEON)

    chip_text = "NOW LIVE"
    font_chip = load_font(24, "display_bold")
    ctw = draw.textlength(chip_text, font=font_chip)
    chip_h = 48
    chip_y = 50
    chip_box = (W - 60 - ctw - 44, chip_y, W - 60, chip_y + chip_h)
    rounded_rect(draw, chip_box, radius=chip_h // 2, fill=NEON)
    draw_text_center(draw,
                     ((chip_box[0] + chip_box[2]) // 2, (chip_box[1] + chip_box[3]) // 2),
                     chip_text, font_chip, NAVY)

    # 2. CAPTION BLOCK  (center-aligned)
    CAP_Y = 810
    font_h1 = load_font(58, "display")
    draw_text_center(draw, (W // 2, CAP_Y), "NEXRYDE IS NOW LIVE", font_h1, WHITE)

    font_h2 = load_font(36, "display_bold")
    draw_text_center(draw, (W // 2, CAP_Y + 68), "on Google Play Store", font_h2, NEON)

    font_sub = load_font(20, "body")
    draw_text_center(draw, (W // 2, CAP_Y + 118),
                     "Scan the code below to download now", font_sub, GREY_300)

    # 3. QR CARD  (top at y=1010, 240px QR + 18px padding = 276px card)
    QR_TARGET = 240
    qr_img = make_qr(target_size=QR_TARGET)
    qr_size = qr_img.size[0]
    qr_x = (W - qr_size) // 2
    qr_y = 1020
    card_pad = 18
    rounded_rect(draw,
                 (qr_x - card_pad, qr_y - card_pad,
                  qr_x + qr_size + card_pad, qr_y + qr_size + card_pad),
                 radius=22, fill=WHITE)
    canvas.paste(qr_img, (qr_x, qr_y))

    # 4. BOTTOM TAGLINE
    font_tag = load_font(20, "body_bold")
    tag = "RIDE SMART   |   RIDE SAFE   |   0% COMMISSION   |   20 FREE TRIPS"
    draw_text_center(draw, (W // 2, H - 30), tag, font_tag, NEON)

    out = OUT_DIR / "nexryde-launch-banner.jpg"
    canvas.convert("RGB").save(out, "JPEG", quality=96, optimize=True, subsampling=0)
    png_out = OUT_DIR / "nexryde-launch-banner.png"
    canvas.convert("RGB").save(png_out, "PNG", optimize=True)
    print(f"[portrait] saved {out} ({out.stat().st_size/1024:.1f} KB)  [{W}x{H}]")
    print(f"[portrait] saved {png_out} ({png_out.stat().st_size/1024:.1f} KB)  [{W}x{H}]")


# ------------------------------------------------------------------ STEP 5: 1600x900 blog-hero banner
def build_landscape():
    W, H = 1600, 900
    canvas = Image.new("RGB", (W, H), NAVY)

    # Left 60% is the hero photo, right 40% is the text panel
    PHOTO_W = 960

    # Left: hero scene (cover-crop into 960x900)
    scene = Image.open(SCENE_PATH).convert("RGB")
    hero = cover_resize(scene, (PHOTO_W, H))
    canvas.paste(hero, (0, 0))
    # Soft gradient fade from photo into navy panel (160px wide)
    fade = Image.new("RGBA", (240, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(fade)
    for i in range(240):
        alpha = int(255 * (i / 240))
        fd.rectangle((i, 0, i + 1, H), fill=(10, 14, 26, alpha))
    canvas.paste(fade, (PHOTO_W - 120, 0), fade)

    draw = ImageDraw.Draw(canvas)

    # RIGHT PANEL geometry
    PX = PHOTO_W + 90       # left edge of right-panel content

    # 1. Wordmark only (no icon) — matches designer's style
    font_brand = load_font(72, "display")
    nex_w = draw.textlength("NEX", font=font_brand)
    draw_text_left(draw, (PX, 80), "NEX", font_brand, WHITE)
    draw_text_left(draw, (PX + nex_w, 80), "RYDE", font_brand, NEON)

    # 2. NOW LIVE chip
    font_chip = load_font(22, "display_bold")
    chip_text = "NOW LIVE ON PLAY STORE"
    ctw = draw.textlength(chip_text, font=font_chip)
    chip_box = (PX, 210, PX + ctw + 40, 210 + 48)
    rounded_rect(draw, chip_box, radius=24, fill=NEON)
    draw_text_center(draw, ((chip_box[0] + chip_box[2]) // 2, (chip_box[1] + chip_box[3]) // 2),
                     chip_text, font_chip, NAVY)

    # 3. Headline
    font_h1 = load_font(70, "display")
    draw_text_left(draw, (PX, 290), "NEXRYDE", font_h1, NEON)
    draw_text_left(draw, (PX, 378), "is now LIVE.", font_h1, WHITE)

    font_h2 = load_font(34, "display_bold")
    draw_text_left(draw, (PX, 482), "Download it right now.", font_h2, WHITE)

    # 4. Feature strap — use pipes instead of bullets
    font_sub = load_font(20, "body_bold")
    draw_text_left(draw, (PX, 542), "0% COMMISSION  |  20 FREE TRIPS", font_sub, GREY_300)

    # 5. QR card
    qr_target = 240
    qr_img = make_qr(target_size=qr_target)
    qr_size = qr_img.size[0]
    qr_x = PX
    qr_y = H - qr_size - 90
    pad = 18
    rounded_rect(draw,
                 (qr_x - pad, qr_y - pad, qr_x + qr_size + pad, qr_y + qr_size + pad),
                 radius=20, fill=WHITE)
    canvas.paste(qr_img, (qr_x, qr_y))

    # 6. Scan instruction beside QR
    font_scan_h = load_font(32, "display_bold")
    font_scan_s = load_font(20, "body")
    scan_x = qr_x + qr_size + 48
    draw_text_left(draw, (scan_x, qr_y + 20), "Scan to install", font_scan_h, WHITE)
    draw_text_left(draw, (scan_x, qr_y + 72), "Point your camera at", font_scan_s, GREY_300)
    draw_text_left(draw, (scan_x, qr_y + 100), "the code to open the", font_scan_s, GREY_300)
    draw_text_left(draw, (scan_x, qr_y + 128), "Play Store instantly.", font_scan_s, GREY_300)

    # 7. Bottom tagline
    font_tag = load_font(18, "body_bold")
    tag = "RIDE SMART  |  RIDE SAFE  |  NIGERIA'S #1 DRIVER-FIRST RIDE-HAILING APP"
    draw_text_center(draw, (W // 2, H - 32), tag, font_tag, NEON_DIM)

    out_jpg = OUT_DIR / "nexryde-launch-banner-wide.jpg"
    out_png = OUT_DIR / "nexryde-launch-banner-wide.png"
    canvas.convert("RGB").save(out_jpg, "JPEG", quality=96, optimize=True, subsampling=0)
    canvas.convert("RGB").save(out_png, "PNG", optimize=True)
    print(f"[blog-hero] saved {out_jpg} ({out_jpg.stat().st_size/1024:.1f} KB)  [{W}x{H}]")
    print(f"[blog-hero] saved {out_png} ({out_png.stat().st_size/1024:.1f} KB)  [{W}x{H}]")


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
    for p in sorted(OUT_DIR.glob("nexryde-launch-banner*.jpg")) + sorted(OUT_DIR.glob("nexryde-launch-banner*.png")):
        print(f"  - {p}  ({p.stat().st_size/1024:.1f} KB)")


if __name__ == "__main__":
    asyncio.run(main())
