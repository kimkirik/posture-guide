from PIL import Image, ImageOps
import os

OUT_DIR = "/Volumes/lucahdd/Antigravity/posture-guide/public/photos"
os.makedirs(OUT_DIR, exist_ok=True)

SOURCES = {
    "chin-tuck": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/chin_tuck_1797690064093.jpg",
    "w-squeeze": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/w_squeeze_1797690078930.jpg",
    "doorway-chest": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/doorway_chest_1797690090944.jpg",
    "neck-side": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/neck_side_1797690121652.jpg",
    "towel-thoracic": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/towel_thoracic_1797690056551.jpg",
    "mckenzie": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/mckenzie_1797690139865.jpg",
    "dead-bug": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/dead_bug_1797690058142.jpg",
    "bird-dog": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/bird_dog_1797690162974.jpg",
    "cat-cow": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/cat_cow_1797690211491.jpg",
    "rest-9090": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/rest_9090_1797690054439.jpg",
    "phone-bad-high": "/Users/kimkirik/.gemini/antigravity/brain/c5c98912-d5fd-4c86-a53f-44b7a14268f8/phone_bad_high_1797690254205.jpg",
}

TARGET_SIZE = (960, 600)
total_bytes = 0

for key, src in SOURCES.items():
    if not os.path.exists(src):
        raise FileNotFoundError(f"Missing source photo for {key}: {src}")
    with Image.open(src) as img:
        rgb = img.convert("RGB")
        fitted = ImageOps.fit(rgb, TARGET_SIZE, method=Image.LANCZOS, centering=(0.5, 0.5))
        out_path = os.path.join(OUT_DIR, f"{key}.jpg")
        fitted.save(out_path, format="JPEG", quality=84, optimize=True, progressive=True)
        sz = os.path.getsize(out_path)
        total_bytes += sz
        print(f"OK {key}.jpg -> {fitted.size} ({sz // 1024} KB)")

print(f"Total 11 photos: {total_bytes / 1024:.1f} KB")
