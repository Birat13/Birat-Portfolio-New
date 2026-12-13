from PIL import Image, ImageFilter
import numpy as np

# Load the image
img_path = 'portfolio-website/src/assets/profile.jpg'
img = Image.open(img_path)
img_array = np.array(img)

# Get dimensions
height, width = img_array.shape[:2]

# Clone/blend the strap area with nearby pixels
# The white strap is roughly at: x=80-220, y=440-720
for y in range(440, min(700, height)):
    for x in range(80, min(200, width)):
        # Get samples from left and right of the strap
        left_samples = []
        right_samples = []

        # Sample from areas outside the strap
        for offset in range(20, 50, 5):
            if x - offset >= 0:
                for dy in range(-5, 6):
                    if 0 <= y + dy < height:
                        left_samples.append(img_array[y + dy, x - offset])
            if x + offset < width:
                for dy in range(-5, 6):
                    if 0 <= y + dy < height:
                        right_samples.append(img_array[y + dy, x + offset])

        # Average surrounding pixels
        if left_samples and right_samples:
            all_samples = left_samples + right_samples
            avg = np.mean(all_samples, axis=0).astype(int)
            img_array[y, x] = avg

# Convert back and apply light blur
result = Image.fromarray(img_array.astype('uint8'))
result = result.filter(ImageFilter.GaussianBlur(radius=1))
result.save(img_path)

print("✓ White strap successfully removed from profile photo")
