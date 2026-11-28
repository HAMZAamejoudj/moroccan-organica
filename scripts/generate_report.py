import os
import re
import json
from collections import defaultdict

IMG_EXTENSIONS = {'.webp', '.png', '.jpg', '.jpeg', '.svg', '.gif', '.avif'}

def evaluate_name(filename):
    name, ext = os.path.splitext(filename)
    
    # Defaults in Next.js
    if filename in ['next.svg', 'vercel.svg', 'globe.svg', 'file.svg', 'window.svg']:
        return False, "Fichier système Next.js (par défaut)", "system"
        
    # Check if random timestamp / generated upload ID (e.g. 1769184768218-q28tqgy)
    if re.match(r'^\d{10,}(?:[-_][a-zA-Z0-9]+)?$', name):
        return False, "Timestamp / ID aléatoire (Upload automatique)", "random_id"
    # Pure hash or uuid
    if re.match(r'^[a-f0-9]{12,}$', name, re.IGNORECASE) or re.match(r'^[a-f0-9\-]{30,}$', name, re.IGNORECASE):
        return False, "Hash / UUID technique", "hash"
    # ChatGPT raw name
    if "chatgpt" in name.lower():
        return False, "Nom générique exporté de ChatGPT", "chatgpt"
    # Generic names like image1, img-01, untitled, download
    if re.match(r'^(image|img|photo|picture|pic|download|screenshot|untitled)[-_0-9]*$', name, re.IGNORECASE):
        return False, "Nom générique sans signification", "generic"
    if re.match(r'^\d+$', name):
        return False, "Numéro seul", "number"
    if len(name) <= 2:
        return False, "Nom trop court / non descriptif", "short"
        
    return True, "Nom descriptif / SEO-friendly", "clean"

def get_status_tag(is_webp, is_real_name, ext):
    if ext == '.svg':
        # SVGs are vectors, generally don't need webp
        return "SVG_VECTOR"
    if is_webp and is_real_name:
        return "PERFECT"          # WebP + Real name
    elif not is_webp and is_real_name:
        return "CONVERT_TO_WEBP"  # Real name, but PNG/JPG
    elif is_webp and not is_real_name:
        return "RENAME_ONLY"      # WebP, but bad name
    else:
        return "RENAME_AND_CONVERT" # Bad name + Bad format

def analyze_all():
    folders_to_check = ['public', 'src']
    
    items = []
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
                    is_real_name, reason, tag_type = evaluate_name(f)
                    size_kb = round(os.path.getsize(full_path) / 1024, 1)
                    category_dir = os.path.dirname(rel_path)
                    status_tag = get_status_tag(is_webp, is_real_name, ext)
                    
                    items.append({
                        'rel_path': rel_path,
                        'dir': category_dir,
                        'filename': f,
                        'ext': ext,
                        'is_webp': is_webp,
                        'is_real_name': is_real_name,
                        'reason': reason,
                        'tag_type': tag_type,
                        'status_tag': status_tag,
                        'size_kb': size_kb
                    })
                    
    return items

items = analyze_all()

# Stats
total = len(items)
webp_count = sum(1 for i in items if i['is_webp'])
svg_count = sum(1 for i in items if i['ext'] == '.svg')
non_webp_raster = total - webp_count - svg_count
real_name_count = sum(1 for i in items if i['is_real_name'])
bad_name_count = total - real_name_count

perfect_count = sum(1 for i in items if i['status_tag'] == 'PERFECT')
convert_count = sum(1 for i in items if i['status_tag'] == 'CONVERT_TO_WEBP')
rename_count = sum(1 for i in items if i['status_tag'] == 'RENAME_ONLY')
rename_convert_count = sum(1 for i in items if i['status_tag'] == 'RENAME_AND_CONVERT')

print("="*60)
print(f"TOTAL IMAGES DU SITE (public + src): {total}")
print(f"Format WebP: {webp_count} | SVGs: {svg_count} | Autres (JPG/PNG): {non_webp_raster}")
print(f"Noms descriptifs (Ha9iqiyin): {real_name_count}")
print(f"Noms aléatoires / non-descriptifs: {bad_name_count}")
print("="*60)
print(f"🟢 Parfait (WebP + Smiya Ha9iqiya): {perfect_count}")
print(f"🟡 Khasshir format ytbdel l WebP (Smiya mziana walakin JPG/PNG): {convert_count}")
print(f"🟠 Khasshir smiya tbdel (Deja WebP walakin smiya khayba): {rename_count}")
print(f"🔴 Khasshum tbdel smiya + format: {rename_convert_count}")
print(f"⚪ SVG (Icônes/Vecteurs): {svg_count}")
print("="*60)

# Save JSON report
with open('scripts/images_report.json', 'w', encoding='utf-8') as f:
    json.dump({
        'summary': {
            'total': total,
            'webp': webp_count,
            'svg': svg_count,
            'non_webp_raster': non_webp_raster,
            'real_name': real_name_count,
            'bad_name': bad_name_count,
            'perfect': perfect_count,
            'convert_to_webp': convert_count,
            'rename_only': rename_count,
            'rename_and_convert': rename_convert_count
        },
        'items': items
    }, f, indent=2, ensure_ascii=False)
