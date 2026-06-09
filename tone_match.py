from PIL import Image, ImageEnhance, ImageStat, ImageOps
import sys
import os

images = ["팔레타이징.png", "패킹.png", "핸들링.png", "인스펙션.png"]

# Calculate average brightness
def get_brightness(img):
    stat = ImageStat.Stat(img.convert('L'))
    return stat.mean[0]

img_objs = {}
brights = {}

for img_name in images:
    if os.path.exists(img_name):
        img = Image.open(img_name).convert('RGB')
        img_objs[img_name] = img
        brights[img_name] = get_brightness(img)

if not img_objs:
    print("No images found.")
    sys.exit(0)

print("Original brightness:")
for k, v in brights.items():
    print(f"{k}: {v}")

max_brightness = max(brights.values())
target_brightness = max_brightness * 1.05 # slightly boost the target to make them all bright

for name, img in img_objs.items():
    # We want to match tones. Let's apply a slight auto-contrast to neutralize color casts
    # and then adjust brightness to match the target.
    
    # Auto contrast helps normalize the black/white points
    img_auto = ImageOps.autocontrast(img, cutoff=1)
    
    # Enhance brightness
    curr_b = get_brightness(img_auto)
    ratio = target_brightness / curr_b if curr_b > 0 else 1.0
    
    # We don't want to overexpose, so we cap the ratio
    ratio = min(ratio, 1.5)
    
    enhancer = ImageEnhance.Brightness(img_auto)
    img_bright = enhancer.enhance(ratio)
    
    # Enhance color (saturation) slightly to make it pop and look premium
    color_enhancer = ImageEnhance.Color(img_bright)
    img_final = color_enhancer.enhance(1.1)
    
    img_final.save(name)
    print(f"Saved optimized {name} with brightness ratio {ratio}")

