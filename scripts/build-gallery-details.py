#!/usr/bin/env python3
"""Extract standalone detail photos from existing catalogue assets. No generated imagery."""
import base64
import io
import json
import re
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
catalogue = json.loads(subprocess.check_output(
    ["node", "-e", "const fs=require('node:fs'); const vm=require('node:vm'); const c={window:{}}; vm.runInNewContext(fs.readFileSync('site/catalog.js','utf8'),c); process.stdout.write(JSON.stringify(c.window.BOW_CATALOG));"],
    cwd=ROOT, text=True))
seen = set()
count = 0
for product in catalogue:
    for view in product["galleryImages"]:
        spec = view.get("crop")
        if not spec:
            continue
        dest = ROOT / view.get("frameSource", view["src"])
        if dest in seen:
            raise ValueError(f"Duplicate detail output: {dest}")
        seen.add(dest)
        src = ROOT / spec["source"]
        if "embedded" in spec:
            # Existing SVG collages embed the actual raster detail photographs.
            matches = re.findall(r'<image\b[^>]*?(?:xlink:href|href)="data:image/[^;]+;base64,([^"]+)"', src.read_text(encoding="utf-8"))
            data = base64.b64decode(matches[spec["embedded"]], validate=True)
            img = Image.open(io.BytesIO(data))
        else:
            img = Image.open(src)
        with img:
            im = ImageOps.exif_transpose(img).convert("RGB")
            if spec.get("rect"):
                x0,y0,x1,y1 = spec["rect"]
                if not (0 <= x0 < x1 <= 1 and 0 <= y0 < y1 <= 1):
                    raise ValueError(f"Invalid crop: {product['id']}: {spec}")
                w,h = im.size
                im = im.crop((round(x0*w),round(y0*h),round(x1*w),round(y1*h)))
            # Do not artificially enlarge low-resolution insets.
            if min(im.size) < 48:
                raise ValueError(f"Detail is too small: {product['id']} {im.size}")
            im.thumbnail((1000,1000), Image.Resampling.LANCZOS)
            dest.parent.mkdir(parents=True,exist_ok=True)
            im.save(dest,"WEBP",quality=90,method=6)
        count += 1
# Render the selected photographic regions on white for thumbnails and enlarged views.
for product in catalogue:
    for view in product["galleryImages"]:
        if "frame" not in view:
            continue
        source = ROOT / view["frameSource"]
        dest = ROOT / view["src"]
        kind, reference_width, reference_height, outline = view["frame"]
        with Image.open(source) as original:
            photo = original.convert("RGB")
        points = [(round(x * photo.width / reference_width), round(y * photo.height / reference_height)) for x, y in outline]
        mask = Image.new("L", photo.size, 0)
        draw = ImageDraw.Draw(mask)
        if kind == "ellipse":
            draw.ellipse(points, fill=255)
        else:
            draw.polygon(points, fill=255)
        bounds = mask.getbbox()
        cropped = Image.composite(photo, Image.new("RGB", photo.size, "white"), mask).crop(bounds)
        margin = max(3, round(max(cropped.size) * 0.06))
        studio = ImageOps.expand(cropped, border=margin, fill="white")
        dest.parent.mkdir(parents=True, exist_ok=True)
        studio.save(dest, "WEBP", quality=94, method=6)

print(f"Built {count} standalone detail photographs.")
for product in catalogue:
    for view in product["galleryImages"] + product["galleryEvidence"]:
        for field in ("src","full"):
            if not (ROOT / view[field].split("?")[0]).is_file():
                raise FileNotFoundError(f"{product['id']}: {view[field]}")
print(f"Verified gallery files for {len(catalogue)} products.")
