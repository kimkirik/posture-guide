import json
import os
import subprocess

ROOT = "/Volumes/lucahdd/Antigravity/posture-guide"
RAW_DIR = os.path.join(ROOT, "raw_videos")
VID_DIR = os.path.join(ROOT, "public", "videos")
PHOTO_DIR = os.path.join(ROOT, "public", "photos")
FFMPEG = "/opt/homebrew/bin/ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe"

os.makedirs(VID_DIR, exist_ok=True)
os.makedirs(PHOTO_DIR, exist_ok=True)

VIDEO_KEYS = [
    "chin-tuck",
    "w-squeeze",
    "doorway-chest",
    "neck-side",
    "towel-thoracic",
    "mckenzie",
    "dead-bug",
    "bird-dog",
    "cat-cow",
    "rest-9090",
    "phone-good",
    "bike-good",
    "bike-console-good",
    "bike-saddle",
]

STATIC_BAD_KEYS = [
    "phone-bad-high",
    "phone-bad-side",
    "bike-bad",
    "bike-console-bad",
]

total_vid_bytes = 0
for key in VIDEO_KEYS:
    src = os.path.join(RAW_DIR, f"{key}.mp4")
    if not os.path.exists(src):
        raise FileNotFoundError(f"Missing raw video: {src}")
    out_mp4 = os.path.join(VID_DIR, f"{key}.mp4")
    out_jpg = os.path.join(PHOTO_DIR, f"{key}.jpg")

    subprocess.run(
        [
            FFMPEG, "-y", "-i", src,
            "-an",
            "-vf", "scale=800:500:force_original_aspect_ratio=increase,crop=800:500,fps=24",
            "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p",
            "-crf", "27", "-preset", "slow", "-movflags", "+faststart",
            out_mp4,
        ],
        check=True,
        capture_output=True,
    )

    subprocess.run(
        [
            FFMPEG, "-y", "-ss", "0.5", "-i", src,
            "-frames:v", "1",
            "-vf", "scale=960:600:force_original_aspect_ratio=increase,crop=960:600",
            "-q:v", "4",
            out_jpg,
        ],
        check=True,
        capture_output=True,
    )

    probe = subprocess.run(
        [
            FFPROBE, "-v", "error",
            "-select_streams", "v:0",
            "-show_entries", "stream=codec_name,width,height,duration",
            "-of", "json",
            out_mp4,
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    info = json.loads(probe.stdout)["streams"][0]
    dur = float(info.get("duration", 0))
    if info.get("codec_name") != "h264" or info.get("width") != 800 or info.get("height") != 500 or dur < 3.0:
        raise RuntimeError(f"Invalid transcoded stream for {key}: {info}")

    sz = os.path.getsize(out_mp4)
    total_vid_bytes += sz
    print(f"VIDEO OK {key}.mp4 -> {info['width']}x{info['height']} {dur:.1f}s ({sz // 1024} KB)")

for key in STATIC_BAD_KEYS:
    src = os.path.join(RAW_DIR, f"{key}.mp4")
    if not os.path.exists(src):
        raise FileNotFoundError(f"Missing raw still source for {key}: {src}")
    out_jpg = os.path.join(PHOTO_DIR, f"{key}.jpg")
    subprocess.run(
        [
            FFMPEG, "-y", "-ss", "1.0", "-i", src,
            "-frames:v", "1",
            "-vf", "scale=960:600:force_original_aspect_ratio=increase,crop=960:600",
            "-q:v", "4",
            out_jpg,
        ],
        check=True,
        capture_output=True,
    )
    sz = os.path.getsize(out_jpg)
    print(f"STILL OK {key}.jpg -> 960x600 ({sz // 1024} KB)")

print(f"ALL DONE! 14 videos total size: {total_vid_bytes / (1024 * 1024):.2f} MB")
