import os, subprocess, sys
import numpy as np
import cv2
from PIL import Image
from scipy.ndimage import gaussian_filter

WS = r"C:\Users\DENİZ\Desktop\BDY company işler ve belgeler\UI tasarımlar örnek\sea-disklinigi-UI"
PUB = os.path.join(WS, "frontend-next", "public")
MEDIA = os.path.join(PUB, "media")
BRAND = os.path.join(PUB, "brand")
VIDEOS = os.path.join(PUB, "videos")

for d in (MEDIA, BRAND, VIDEOS):
    os.makedirs(d, exist_ok=True)

def save_webp(src, dst_name, max_w=1920, quality=86):
    im = Image.open(src).convert("RGB")
    if im.width > max_w:
        h = int(im.height * (max_w / im.width))
        im = im.resize((max_w, h), Image.Resampling.LANCZOS)
    out = os.path.join(MEDIA, dst_name)
    im.save(out, "WEBP", quality=quality, method=6)
    print(f"[WEBP] {dst_name} -> {im.size[0]}x{im.size[1]} ({os.path.getsize(out)//1024} KB)")

# 1. Official Clinic Photos (ana(foto-video))
ana = os.path.join(WS, "ana(foto-video)")
clinic_map = {
    "Gemini_Generated_Image_10719b2ae07effb4 (1).jpeg": "clinic-exterior-walkway.webp",
    "Gemini_Generated_Image_10719b2ae07effb4 (2).jpeg": "clinic-aerial-bosphorus.webp",
    "Gemini_Generated_Image_10719b2ae07effb4 (3).jpeg": "clinic-atrium-lobby.webp",
    "Gemini_Generated_Image_10719b2ae07effb4 (4).jpeg": "clinic-koi-suite.webp",
    "Gemini_Generated_Image_10719b2ae07effb4 (5).jpeg": "clinic-bosphorus-vip.webp",
    "Gemini_Generated_Image_10719b2ae07effb4 (6).jpeg": "clinic-cbct-3d.webp",
    "Gemini_Generated_Image_10719b2ae07effb4 (7).jpeg": "clinic-sterilization.webp",
    "Gemini_Generated_Image_10719b2ae07effb4.jpeg":     "clinic-pedodonti-ocean.webp",
    "Gemini_Generated_Image_ec2972bcb8bc3cab (1).jpeg": "clinic-koi-suite-alt.webp",
    "Gemini_Generated_Image_ec2972bcb8bc3cab (2).jpeg": "clinic-doctors-welcome.webp",
    "Gemini_Generated_Image_ec2972bcb8bc3cab.jpeg":     "clinic-bosphorus-consult.webp",
}
for src_f, dst_f in clinic_map.items():
    save_webp(os.path.join(ana, src_f), dst_f, max_w=1920, quality=86)

# 2. Unbranded Dental Art Pieces (pintterest fotolar)
pint = os.path.join(WS, "pintterest fotolar", "örnek diş kliniği fotolar")
art_map = {
    "0bed00bbaf60d84e5004992d1dfc9957.jpg": "art-marble-smile.webp",
    "4519be12f0ee0a36df8321ef7caf3a9a.jpg": "art-monochrome-arch.webp",
    "e372f3a200221a5234657f290b47b4cf.jpg": "art-colosseum-molar.webp",
    "98a301647a2fc72bbc4613d7621092c3.jpg": "art-vintage-dental.webp",
}
for src_f, dst_f in art_map.items():
    save_webp(os.path.join(pint, src_f), dst_f, max_w=1400, quality=88)

# 3. Brand Logo Clean Transparent Cutouts (Blue #0033AF + Pure White)
logo_src = os.path.join(ana, "sea-disklinigi.png")
logo_rgba = np.array(Image.open(logo_src).convert("RGBA")).astype(np.float32)
r, g, b, a = logo_rgba[:,:,0], logo_rgba[:,:,1], logo_rgba[:,:,2], logo_rgba[:,:,3]
# White background matte extraction: blue logo on white -> alpha from darkness/blueness
lum = (0.299 * r + 0.587 * g + 0.114 * b)
# Pixel is logo where not near-white; compute smooth alpha based on distance from white (255,255,255)
dist_white = np.sqrt((255.0 - r)**2 + (255.0 - g)**2 + (255.0 - b)**2)
# Max distance for #0033AF from white is ~351
alpha = np.clip((dist_white - 18.0) / 140.0, 0.0, 1.0)
alpha = np.where(a < 10, 0.0, alpha)

# Crop tight bounding box
ys, xs = np.where(alpha > 0.05)
pad = 12
y0, y1 = max(0, ys.min() - pad), min(alpha.shape[0], ys.max() + pad)
x0, x1 = max(0, xs.min() - pad), min(alpha.shape[1], xs.max() + pad)
alpha_crop = (alpha[y0:y1, x0:x1] * 255.0).clip(0, 255).astype(np.uint8)

# Pure #0033AF blue logo (no white fringe!)
h, w = alpha_crop.shape
blue_out = np.zeros((h, w, 4), dtype=np.uint8)
blue_out[:,:,0] = 0
blue_out[:,:,1] = 51
blue_out[:,:,2] = 175
blue_out[:,:,3] = alpha_crop
Image.fromarray(blue_out, "RGBA").resize((w // 2, h // 2), Image.Resampling.LANCZOS).save(os.path.join(BRAND, "sea-logo-blue.png"))

# Pure #FFFFFF white logo for dark backgrounds
white_out = np.zeros((h, w, 4), dtype=np.uint8)
white_out[:,:,0] = 255
white_out[:,:,1] = 255
white_out[:,:,2] = 255
white_out[:,:,3] = alpha_crop
Image.fromarray(white_out, "RGBA").resize((w // 2, h // 2), Image.Resampling.LANCZOS).save(os.path.join(BRAND, "sea-logo-white.png"))
print(f"[BRAND] sea-logo-blue.png & sea-logo-white.png saved ({w//2}x{h//2})")

# 4. Founder/CEO Mustafa Deniz Güçlü — Full WebP + Studio White-Bg Alpha Cutout
ceo_dir = os.path.join(WS, "müdür-ceo mustafa deniz güçlü")
ceo_files = [
    ("WhatsApp Image 2026-12-31 at 13.25.54 (1).jpeg", "ceo-mustafa-navy.webp", "ceo-mustafa-navy-cutout.png"),
    ("WhatsApp Image 2026-12-31 at 13.25.54.jpeg",     "ceo-mustafa-olive.webp", "ceo-mustafa-olive-cutout.png"),
]

def cutout_white_studio_portrait(src_path, out_png):
    bgr = cv2.imdecode(np.fromfile(src_path, dtype=np.uint8), cv2.IMREAD_COLOR)
    h, w = bgr.shape[:2]
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    # Flood fill from top corners & upper borders to identify pure studio white background
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    # Background is very bright & low saturation (studio white > 240)
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    is_white_cand = ((hsv[:,:,1] < 24) & (gray > 236)).astype(np.uint8)
    # Connected components of white candidates; keep only components touching image top/left/right edge
    num_labels, labels = cv2.connectedComponents(is_white_cand, connectivity=8)
    edge_labels = set()
    edge_labels.update(np.unique(labels[0, :]).tolist())
    edge_labels.update(np.unique(labels[:, 0]).tolist())
    edge_labels.update(np.unique(labels[:, -1]).tolist())
    edge_labels.discard(0)

    bg_mask = np.isin(labels, list(edge_labels)).astype(np.uint8)
    fg_hard = 1 - bg_mask

    # Refine boundary with soft alpha matting in a 5px band around silhouette
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    dilated_bg = cv2.dilate(bg_mask, kernel, iterations=2)
    eroded_bg = cv2.erode(bg_mask, kernel, iterations=1)
    edge_band = (dilated_bg - eroded_bg) > 0

    alpha = (fg_hard * 255.0).astype(np.float32)
    # In edge band, compute smooth alpha from luminance relative to white (252)
    lum = (0.299*rgb[:,:,0] + 0.587*rgb[:,:,1] + 0.114*rgb[:,:,2]).astype(np.float32)
    soft_a = np.clip((250.0 - lum) / 55.0, 0.0, 1.0) * 255.0
    alpha = np.where(edge_band, np.minimum(alpha, soft_a), alpha)
    alpha = gaussian_filter(alpha, sigma=0.75)
    alpha = np.where(eroded_bg > 0, 0.0, alpha)

    # Decontaminate white fringe on semi-transparent edge pixels
    rgb_f = rgb.astype(np.float32)
    a_norm = np.clip(alpha / 255.0, 0.0, 1.0)
    semi = (a_norm > 0.04) & (a_norm < 0.96)
    for c in range(3):
        # Solve C_obs = a * C_fg + (1 - a) * 255  =>  C_fg = (C_obs - (1-a)*255) / a
        unmixed = np.clip((rgb_f[:,:,c] - (1.0 - a_norm) * 255.0) / np.maximum(a_norm, 0.15), 0.0, 255.0)
        rgb_f[:,:,c] = np.where(semi, unmixed, rgb_f[:,:,c])

    # Crop vertical empty headroom slightly so portrait sits powerfully inside frames
    ys, xs = np.where(alpha > 10)
    y0 = max(0, ys.min() - 16)
    y1 = h
    x0 = max(0, xs.min() - 12)
    x1 = min(w, xs.max() + 12)

    rgba = np.dstack([rgb_f[y0:y1, x0:x1].astype(np.uint8), alpha[y0:y1, x0:x1].clip(0,255).astype(np.uint8)])
    Image.fromarray(rgba, "RGBA").save(out_png)
    print(f"[CUTOUT] {os.path.basename(out_png)} -> {rgba.shape[1]}x{rgba.shape[0]}")

for src_f, webp_f, png_f in ceo_files:
    src_p = os.path.join(ceo_dir, src_f)
    save_webp(src_p, webp_f, max_w=1200, quality=88)
    cutout_white_studio_portrait(src_p, os.path.join(MEDIA, png_f))

# 5. Optimize Clinic Videos + Posters via FFmpeg
vids = [
    ("gemini_generated_video_6b55dd22.mp4", "sea-clinic-film-1.mp4", "clinic-film-1-poster.webp"),
    ("Generated Video December 31, 2026 - 1_33PM.mp4", "sea-clinic-film-2.mp4", "clinic-film-2-poster.webp"),
]
for src_v, dst_v, poster_v in vids:
    src_path = os.path.join(ana, src_v)
    dst_path = os.path.join(VIDEOS, dst_v)
    poster_jpg = os.path.join(VIDEOS, poster_v + ".tmp.jpg")
    subprocess.run([
        "ffmpeg", "-y", "-i", src_path,
        "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-pix_fmt", "yuv420p",
        "-vf", "scale='min(1280,iw)':-2",
        "-g", "24", "-movflags", "+faststart",
        "-c:a", "aac", "-b:a", "128k",
        dst_path
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.run([
        "ffmpeg", "-y", "-ss", "00:00:01.0", "-i", src_path,
        "-frames:v", "1", "-q:v", "2", poster_jpg
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    save_webp(poster_jpg, poster_v, max_w=1600, quality=85)
    os.remove(poster_jpg)
    print(f"[VIDEO] {dst_v} ({os.path.getsize(dst_path)//1024} KB)")

print("ALL MEDIA PROCESSED SUCCESSFULLY!")