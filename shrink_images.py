# Put this file beside index.html, then run:  python shrink_images.py
# Your original img folder is NOT changed. Smaller copies go to img_small.
import shutil
from pathlib import Path
from PIL import Image, ImageOps

TARGET_MB = 23                      # a little under 24 MB, for safety
root = Path(__file__).parent
src, out = root / "img", root / "img_small"
code = "".join((root / f).read_text(encoding="utf-8").lower()
               for f in ("index.html", "script.js", "style.css"))

files = [f for f in src.rglob("*") if f.is_file()]
used = [f for f in files if ("img/" + f.relative_to(src).as_posix()).lower() in code]
unused = [f for f in files if f not in used]

# (longest side in px, JPG quality, reduce PNG colours) - gentlest first
LEVELS = [(2000, 85, False), (1600, 82, False), (1600, 82, True), (1200, 78, True), (1000, 72, True)]

def shrink(f, dest, side, quality, fewer_colours):
    dest.parent.mkdir(parents=True, exist_ok=True)
    ext = f.suffix.lower()
    if ext in (".png", ".jpg", ".jpeg"):
        im = Image.open(f)
        if getattr(im, "n_frames", 1) == 1:          # leave animations alone
            icc = im.info.get("icc_profile")
            im = ImageOps.exif_transpose(im)
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGBA" if ext == ".png" else "RGB")
            im.thumbnail((side, side), Image.LANCZOS)
            if ext == ".png":
                if fewer_colours:
                    im = im.quantize(256, method=2 if im.mode == "RGBA" else 0)
                im.save(dest, "PNG", optimize=True, icc_profile=icc)
            else:
                im.convert("RGB").save(dest, "JPEG", quality=quality, optimize=True,
                                       progressive=True, icc_profile=icc)
            if dest.stat().st_size < f.stat().st_size:
                return
    shutil.copy2(f, dest)

mb = lambda fs: sum(f.stat().st_size for f in fs) / 1024 / 1024

for level in LEVELS:
    shutil.rmtree(out, ignore_errors=True)
    for f in used:
        shrink(f, out / f.relative_to(src), *level)
    result = [f for f in out.rglob("*") if f.is_file()]
    if mb(result) <= TARGET_MB:
        break

print(f"Before: {mb(files):.1f} MB   After: {mb(result):.1f} MB (max side {level[0]}px)")
if unused:
    print(f"\nNot used by your site, so not copied ({mb(unused):.1f} MB):")
    for f in unused: print("  ", f.relative_to(src))
print("\nBiggest files now:")
for f in sorted(result, key=lambda f: f.stat().st_size, reverse=True)[:5]:
    print(f"   {f.stat().st_size/1024/1024:.1f} MB  {f.relative_to(out)}")
if mb(result) > TARGET_MB:
    print("\nStill too big. Send me this output.")