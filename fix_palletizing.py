from PIL import Image, ImageEnhance

img_name = "팔레타이징.png"
img = Image.open(img_name).convert('RGB')

# Reduce brightness by 15% (factor of 0.85)
enhancer = ImageEnhance.Brightness(img)
img_darker = enhancer.enhance(0.85)

# Restore some contrast that might have been washed out
contrast_enhancer = ImageEnhance.Contrast(img_darker)
img_final = contrast_enhancer.enhance(1.05)

img_final.save(img_name)
print(f"Reduced brightness of {img_name}")
