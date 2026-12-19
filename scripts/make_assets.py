from PIL import Image, ImageDraw, ImageFont
import os

ROOT = "/Volumes/lucahdd/Antigravity/posture-guide"
ICON_OUT = os.path.join(ROOT, "public", "icon-512.png")
LAUNCHER_OUT = os.path.join(ROOT, "android", "app", "src", "main", "res", "mipmap-xxxhdpi", "ic_launcher.png")
THUMB_OUT = os.path.join(ROOT, "public", "thumb.jpg")

os.makedirs(os.path.dirname(LAUNCHER_OUT), exist_ok=True)
os.makedirs(os.path.dirname(ICON_OUT), exist_ok=True)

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

# 1. 512x512 App Icon (2x supersampled for crisp anti-aliasing)
S = 1024
icon = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(icon)
for y in range(0, S, 4):
    t = y / S
    c = (int(20 - t * 8), int(184 - t * 68), int(166 - t * 56), 255)
    d.rectangle([0, y, S, y + 4], fill=c)

# Rounded mask
mask = Image.new("L", (S, S), 0)
md = ImageDraw.Draw(mask)
md.rounded_rectangle([0, 0, S, S], radius=220, fill=255)
icon.putalpha(mask)

d = ImageDraw.Draw(icon)
d.rounded_rectangle([40, 40, S - 40, S - 40], radius=184, outline=(153, 246, 228, 130), width=12)

# Soft vertical alignment guide
for y in range(150, 880, 48):
    d.line([(512, y), (512, min(y + 26, 880))], fill=(204, 251, 241, 150), width=10)

# Clean minimalist wellness silhouette (head + gentle curved shoulders + glowing spine beads)
d.ellipse([428, 178, 596, 346], fill=(255, 255, 255, 255))
d.pieslice([276, 396, 748, 868], start=180, end=360, fill=(255, 255, 255, 242))
spine_pts = [(512, 430), (492, 526), (512, 622), (532, 718), (512, 814)]
d.line(spine_pts, fill=(13, 148, 136, 255), width=36, joint="curve")
for (x, y) in spine_pts:
    d.ellipse([x - 32, y - 32, x + 32, y + 32], fill=(255, 255, 255, 255), outline=(15, 118, 110, 255), width=12)

icon_final = icon.resize((512, 512), Image.LANCZOS)
icon_final.save(ICON_OUT)
icon_final.save(LAUNCHER_OUT)
print("Saved crisp icon:", ICON_OUT)

# 2. 1200x800 Portal Thumbnail (2x supersampled 2400x1600 -> 1200x800)
TW, TH = 2400, 1600
thumb = Image.new("RGB", (TW, TH), (11, 20, 18))
td = ImageDraw.Draw(thumb)

for y in range(0, TH, 4):
    ratio = y / TH
    r = int(13 + ratio * 7)
    g = int(38 + (1 - ratio) * 28)
    b = int(34 + (1 - ratio) * 24)
    td.rectangle([0, y, TW, y + 4], fill=(r, g, b))

# Subtle ambient circles
td.ellipse([1160, -240, 2560, 1160], fill=(16, 62, 56))
td.ellipse([-300, 960, 900, 2100], fill=(15, 48, 44))

# Right studio card
td.rounded_rectangle([1340, 160, 2240, 1440], radius=84, fill=(18, 33, 30), outline=(45, 212, 191), width=8)
# Subtle inner light gradient top
td.rounded_rectangle([1360, 180, 2220, 1220], radius=68, fill=(22, 42, 38))

# Ideal alignment dashed line
for y in range(250, 1160, 48):
    td.line([(1810, y), (1810, min(y + 26, 1160))], fill=(94, 234, 212), width=8)

# Soft studio character (smooth hair, warm skin, teal athletic top, pearl spine, natural short neck)
# Hair ponytail & volume
td.ellipse([1650, 415, 1770, 535], fill=(38, 46, 62))
# Torso (teal athletic silhouette)
td.rounded_rectangle([1680, 620, 1940, 1140], radius=110, fill=(13, 148, 136))
td.rounded_rectangle([1710, 640, 1910, 1120], radius=95, fill=(20, 184, 166))
# Neck (short natural proportion)
td.rounded_rectangle([1772, 565, 1852, 650], radius=32, fill=(242, 200, 170))
# Head
td.ellipse([1718, 385, 1906, 585], fill=(248, 214, 188))
# Hair cap
td.pieslice([1708, 371, 1910, 565], start=170, end=355, fill=(38, 46, 62))
# Gentle eye & cheek & smile
td.ellipse([1846, 475, 1860, 489], fill=(30, 41, 59))
td.ellipse([1824, 507, 1856, 525], fill=(244, 132, 146))
td.arc([1842, 519, 1880, 549], start=15, end=140, fill=(154, 107, 82), width=6)

# Spine pearl curve
for (sx, sy) in [(1810, 670), (1798, 770), (1810, 870), (1822, 970), (1810, 1070)]:
    td.ellipse([sx - 20, sy - 20, sx + 20, sy + 20], fill=(204, 251, 241), outline=(13, 148, 136), width=8)

# Tuck arrow
td.line([(1530, 487), (1668, 487)], fill=(94, 234, 212), width=16)
td.polygon([(1654, 453), (1702, 487), (1654, 521)], fill=(94, 234, 212))

# Bottom pill inside card
td.rounded_rectangle([1430, 1264, 2150, 1384], radius=60, fill=(13, 148, 136))

# Left typography
f_badge = load_font(56)
f_title = load_font(148)
f_sub = load_font(66)
f_chip = load_font(52)

td.rounded_rectangle([168, 224, 960, 344], radius=60, fill=(13, 148, 136))
td.text((234, 250), "스튜디오급 SVG 관절 모션", font=f_badge, fill=(255, 255, 255))

td.text((168, 440), "내 목·허리", font=f_title, fill=(240, 253, 250))
td.text((168, 636), "자세 교정 가이드", font=f_title, fill=(94, 234, 212))

td.text((168, 880), "거북목 · 일자목 · 허리 코어 · O/X 비교", font=f_sub, fill=(184, 212, 204))
td.text((168, 984), "누워서 폰 자세 · 실내자전거 & 태블릿", font=f_sub, fill=(184, 212, 204))

chips = [("운동 타이머 & 비프음", 168, 590), ("다크/라이트", 800, 410)]
for label, cx, w in chips:
    td.rounded_rectangle([cx, 1180, cx + w, 1300], radius=40, fill=(22, 42, 38), outline=(45, 212, 191), width=5)
    td.text((cx + 52, 1210), label, font=f_chip, fill=(238, 245, 242))

td.text((1550, 1292), "PC · 모바일 · APK", font=f_badge, fill=(255, 255, 255))

thumb_final = thumb.resize((1200, 800), Image.LANCZOS)
thumb_final.save(THUMB_OUT, quality=94)
print("Saved crisp thumb:", THUMB_OUT)
