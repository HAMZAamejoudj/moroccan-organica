from PIL import Image
import os

src_file = 'public/images/benefits/aker-fassi.jpg'
out_file = 'public/images/benefits/aker-fassi_test.webp'

orig_size = os.path.getsize(src_file) / 1024
im = Image.open(src_file)
# convert to RGB if RGBA or P
if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
    im.save(out_file, 'WEBP', quality=92, method=6)
else:
    im.convert('RGB').save(out_file, 'WEBP', quality=90, method=6)

new_size = os.path.getsize(out_file) / 1024

print(f"Original JPG: {orig_size:.1f} KB -> WebP (Q90): {new_size:.1f} KB (Reduced by {(1-new_size/orig_size)*100:.1f}%)")
if os.path.exists(out_file):
    os.remove(out_file)
