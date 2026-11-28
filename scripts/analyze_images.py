import os
import re
import json
from collections import defaultdict

IMG_EXTENSIONS = {'.webp', '.png', '.jpg', '.jpeg', '.svg', '.gif', '.avif'}

def evaluate_name(filename):
    name, ext = os.path.splitext(filename)
    # Check if random timestamp / generated upload ID (e.g. 1769184768218-q28tqgy)
    if re.match(r'^\d{10,}(?:[-_][a-zA-Z0-9]+)?$', name):
        return False, "Timestamp / ID aléatoire (Upload)"
    # Pure hash or uuid
    if re.match(r'^[a-f0-9]{12,}$', name, re.IGNORECASE) or re.match(r'^[a-f0-9\-]{30,}$', name, re.IGNORECASE):
        return False, "Hash / UUID"
    # ChatGPT raw name
    if "chatgpt" in name.lower():
        return False, "Nom générique ChatGPT"
    # Generic names like image1, img-01, untitled, download
    if re.match(r'^(image|img|photo|picture|pic|download|screenshot|untitled|file|window|globe)[-_0-9]*$', name, re.IGNORECASE):
        # file, window, globe are default Next.js svgs, but still generic
        return False, "Nom générique"
    if re.match(r'^\d+$', name):
        return False, "Numéro seul"
    # Single letter or very short ambiguous
    if len(name) <= 2:
        return False, "Nom trop court / non descriptif"
    return True, "Nom descriptif / SEO friendly"

def analyze():
    # Analyze public and src
    folders_to_check = ['public', 'src']
    
    results = []
    
    for folder in folders_to_check:
        if not os.path.exists(folder):
            continue
        for root, dirs, files in os.walk(folder):
            for f in files:
                ext = os.path.splitext(f)[1].lower()
                if ext in IMG_EXTENSIONS:
                    full_path = os.path.join(root, f)
                    rel_path = os.path.relpath(full_path, '.').replace('\\', '/')
                    is_webp = (ext == '.webp')
                    is_real_name, reason = evaluate_name(f)
                    size_kb = round(os.path.getsize(full_path) / 1024, 1)
                    
                    results.append({
                        'folder': folder,
                        'rel_path': rel_path,
                        'filename': f,
                        'ext': ext,
                        'is_webp': is_webp,
                        'is_real_name': is_real_name,
                        'reason': reason,
                        'size_kb': size_kb
                    })
    
    return results

if __name__ == '__main__':
    data = analyze()
    with open('scripts/images_audit.json', 'w', encoding='utf-8') as out:
        json.dump(data, out, indent=2, ensure_ascii=False)
    
    print(f"Total images analyzed: {len(data)}")
    webp_count = sum(1 for d in data if d['is_webp'])
    non_webp_count = len(data) - webp_count
    real_name_count = sum(1 for d in data if d['is_real_name'])
    bad_name_count = len(data) - real_name_count
    
    print(f"WebP: {webp_count} ({round(webp_count/len(data)*100, 1)}%)")
    print(f"Non-WebP: {non_webp_count} ({round(non_webp_count/len(data)*100, 1)}%)")
    print(f"Nom descriptif: {real_name_count} ({round(real_name_count/len(data)*100, 1)}%)")
    print(f"Nom non-descriptif / aléatoire: {bad_name_count} ({round(bad_name_count/len(data)*100, 1)}%)")
