from PIL import Image, ImageDraw, ImageFont
import os

ROOT = "/Volumes/lucahdd/Antigravity/posture-guide"
ICON_OUT = os.path.join(ROOT, "public", "icon-512.png")
LAUNCHER_OUT = os.path.join(ROOT, "android", "app", "src", "main", "res", "mipmap-xxxhdpi", "ic_launcher.png")
THUMB_OUT = os.path.join(ROOT, "public", "thumb.jpg")

os.makedirs(os.path.dirname(LAUNCHER_OUT), exist_ok=True)
os.makedirs(os.path.dirname(ICON_OUT), exist_ok=True)

# 1. 512x512 App Icon (Teal slate background + clean spine alignment graphic)
icon = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
d = ImageDraw.Draw(icon)
d.rounded_rectangle([0, 0, 512, 512], radius=112, fill=(13, 148, 136, 255))
d.rounded_rectangle([24, 24, 488, 488], radius=92, outline=(94, 234, 212, 160), width=8)

# Ideal alignment dashed vertical line
for y in range(74, 444, 28):
    d.line([(256, y), (256, min(y + 16, 444))], fill=(204, 251, 241, 150), width=6)

# Minimalist human head + spine curve + posture shoulders
d.ellipse([212, 86, 300, 174], fill=(255, 255, 255, 255))
d.rounded_rectangle([146, 206, 366, 266], radius=30, fill=(255, 255, 255, 255))
# Spine nodes glowing softly
spine_pts = [(256, 212), (242, 264), (256, 316), (270, 368), (256, 420)]
d.line(spine_pts, fill=(17, 94, 89, 255), width=26, joint="curve")
for (x, y) in spine_pts:
    d.ellipse([x - 22, y - 22, x + 22, y + 22], fill=(255, 255, 255, 255), outline=(17, 94, 89, 255), width=8)

icon.save(ICON_OUT)
icon.save(LAUNCHER_OUT)
print("Saved icon:", ICON_OUT)

# 2. 1200x800 Portal Thumbnail
thumb = Image.new("RGB", (1200, 800), (12, 19, 17))
td = ImageDraw.Draw(thumb)

# Smooth dark teal gradient background
for y in range(0, 800, 4):
    ratio = y / 800.0
    r = int(14 + ratio * 6)
    g = int(34 + (1 - ratio) * 24)
    b = int(30 + (1 - ratio) * 22)
    td.rectangle([0, y, 1200, y + 4], fill=(r, g, b))

# Subtle architectural grid
for x in range(0, 1200, 60):
    td.line([(x, 0), (x, 800)], fill=(45, 212, 191, 20), width=1)
for y in range(0, 800, 60):
    td.line([(0, y), (1200, y)], fill=(45, 212, 191, 20), width=1)

# Right side clean vector illustration panel
td.rounded_rectangle([690, 90, 1110, 710], radius=38, fill=(20, 33, 29), outline=(45, 212, 191), width=4)
# Vertical green alignment line
for y in range(140, 660, 26):
    td.line([(900, y), (900, min(y + 15, 660))], fill=(45, 212, 191), width=4)
# Bad ghost head/neck (coral red dashed feel)
td.ellipse([800, 206, 890, 296], outline=(248, 113, 113), width=6)
td.line([(846, 296), (900, 390)], fill=(248, 113, 113), width=8)
# Good head/neck/torso (crisp teal/white)
td.ellipse([854, 180, 946, 272], fill=(229, 195, 168), outline=(45, 212, 191), width=6)
td.rounded_rectangle([850, 322, 950, 560], radius=46, fill=(74, 109, 100), outline=(45, 212, 191), width=5)
# Spine dots
for (sx, sy) in [(900, 340), (892, 396), (900, 452), (908, 508), (900, 558)]:
    td.ellipse([sx - 10, sy - 10, sx + 10, sy + 10], fill=(45, 212, 191))
# Horizontal tuck arrow
td.line([(760, 226), (836, 226)], fill=(45, 212, 191), width=8)
td.polygon([(830, 208), (854, 226), (830, 244)], fill=(45, 212, 191))
# Badge bottom right
td.rounded_rectangle([740, 610, 1060, 670], radius=30, fill=(13, 148, 136))

# Left side typography
def load_font(size):
    candidates = [
        "/System/Library/Fonts/AppleSDGothicNeo.ttc",
        "/Library/Fonts/NanumGothicBold.ttf",
        "/System/Library/Fonts/Supplemental/AppleGothic.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

f_badge = load_font(30)
f_title = load_font(74)
f_sub = load_font(34)
f_chip = load_font(28)

td.rounded_rectangle([88, 118, 468, 178], radius=30, fill=(13, 148, 136))
td.text((120, 130), "100% 자체 제작 SVG 모션", font=f_badge, fill=(255, 255, 255))

td.text((88, 228), "내 목·허리", font=f_title, fill=(240, 253, 250))
td.text((88, 326), "자세 교정 가이드", font=f_title, fill=(94, 234, 212))

td.text((88, 444), "거북목 · 일자목 · 허리 코어 · O/X 비교", font=f_sub, fill=(176, 204, 196))
td.text((88, 496), "누워서 폰 자세 · 실내자전거 & 태블릿", font=f_sub, fill=(176, 204, 196))

chips = [("운동 타이머 & 비프음", 88), ("다크/라이트", 408)]
for label, cx in chips:
    w = 290 if "타이머" in label else 210
    td.rounded_rectangle([cx, 594, cx + w, 654], radius=20, fill=(24, 42, 37), outline=(45, 212, 191), width=2)
    td.text((cx + 26, 608), label, font=f_chip, fill=(238, 245, 242))

td.text((786, 623), "PC · 모바일 · APK", font=f_badge, fill=(255, 255, 255))

thumb.save(THUMB_OUT, quality=92)
print("Saved thumb:", THUMB_OUT)
