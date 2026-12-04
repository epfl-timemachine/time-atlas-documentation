# /// script
# dependencies = ["pillow", "imagequant", "pyoxipng"]
# ///
# Callout coordinates are CSS pixels of the 1440x900 viewport. Screenshots are taken at scale 2.
import io
import json
import sys
from pathlib import Path

import imagequant
import oxipng
from PIL import Image, ImageDraw, ImageFont

SCALE = 2
ACCENT = (234, 88, 12)  # orange, distinct from the violet of the interface
WHITE = (255, 255, 255)
FONT_CANDIDATES = [
    ("Helvetica.ttc", 1),
    ("/System/Library/Fonts/Helvetica.ttc", 1),
    ("DejaVuSans-Bold.ttf", 0),
    ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 0),
    ("Arial Bold.ttf", 0),
    ("arialbd.ttf", 0),
]


def load_font(size):
    for name, index in FONT_CANDIDATES:
        try:
            return ImageFont.truetype(name, size, index=index)
        except OSError:
            continue
    return ImageFont.load_default(size)


FONT = load_font(17 * SCALE)


def s(v):
    return round(v * SCALE)


def compress_original(path):
    with Image.open(path) as img:
        if img.mode == "P":
            return
        img.load()
    path.write_bytes(compress(img))


def annotate(spec, originals, output):
    img = Image.open(originals / spec["source"]).convert("RGB")
    draw = ImageDraw.Draw(img)
    for c in spec["callouts"]:
        if "box" in c:
            x0, y0, x1, y1 = c["box"]
            draw.rounded_rectangle([s(x0 - 1), s(y0 - 1), s(x1 + 1), s(y1 + 1)], radius=s(7), outline=WHITE, width=s(5))
            draw.rounded_rectangle([s(x0), s(y0), s(x1), s(y1)], radius=s(6), outline=ACCENT, width=s(2.5))
        tx, ty = c["target"]
        dx, dy = c["disc"]
        if (tx, ty) != (dx, dy):
            draw.line([s(dx), s(dy), s(tx), s(ty)], fill=WHITE, width=s(5))
            draw.line([s(dx), s(dy), s(tx), s(ty)], fill=ACCENT, width=s(2.5))
        r = 15
        draw.ellipse([s(dx - r), s(dy - r), s(dx + r), s(dy + r)], fill=ACCENT, outline=WHITE, width=s(2.5))
        draw.text((s(dx), s(dy)), str(c["n"]), fill=WHITE, font=FONT, anchor="mm")
    if "crop" in spec:
        img = img.crop(tuple(s(v) for v in spec["crop"]))
    out = output / spec["output"]
    out.write_bytes(compress(img))
    print(out, img.size)


def compress(img):
    quantized = imagequant.quantize_pil_image(img.convert("RGBA"), dithering_level=1.0, max_colors=256, min_quality=80, max_quality=95)
    buffer = io.BytesIO()
    quantized.save(buffer, format="PNG")
    return oxipng.optimize_from_memory(buffer.getvalue(), level=4, strip=oxipng.StripChunks.safe())


HERE = Path(__file__).resolve().parent
DOCS = HERE.parent.parent / "docs" / "guides"


def main():
    guides = sys.argv[1:] or sorted(p.parent.name for p in HERE.glob("*/callouts.json"))
    for guide in guides:
        specs = json.loads((HERE / guide / "callouts.json").read_text())
        (DOCS / guide).mkdir(parents=True, exist_ok=True)
        for original in sorted((HERE / guide / "originals").glob("*.png")):
            compress_original(original)
        for spec in specs:
            annotate(spec, HERE / guide / "originals", DOCS / guide)


main()
