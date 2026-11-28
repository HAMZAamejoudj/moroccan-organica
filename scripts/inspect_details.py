import json

with open('scripts/images_report.json', encoding='utf-8') as f:
    data = json.load(f)

items = data['items']

print('--- WEBP WITH NON-DESCRIPTIVE NAMES ---')
for i in items:
    if i['status_tag'] == 'RENAME_ONLY':
        print(f"  {i['rel_path']} -> {i['reason']}")

print('\n--- BREAKDOWN OF 64 RENAME_AND_CONVERT BY DIRECTORY ---')
by_dir = {}
for i in items:
    if i['status_tag'] == 'RENAME_AND_CONVERT':
        d = i['dir']
        by_dir[d] = by_dir.get(d, 0) + 1

for d, c in sorted(by_dir.items(), key=lambda x: -x[1]):
    print(f"  {d}: {c} images")

print('\n--- ALL ITEMS IN public/images/blog ---')
blog_items = [i for i in items if 'blog' in i['rel_path']]
print(f"Total blog images: {len(blog_items)}")
for b in blog_items[:10]:
    print(f"  {b['rel_path']} ({b['ext']}) - WebP: {b['is_webp']} - RealName: {b['is_real_name']}")

print('\n--- BREAKDOWN OF ALL BY FOLDER ---')
all_dirs = {}
for i in items:
    d = i['dir']
    if d not in all_dirs:
        all_dirs[d] = {'total': 0, 'webp': 0, 'jpg': 0, 'png': 0, 'svg': 0, 'real_name': 0, 'bad_name': 0}
    all_dirs[d]['total'] += 1
    if i['ext'] == '.webp': all_dirs[d]['webp'] += 1
    elif i['ext'] in ['.jpg', '.jpeg']: all_dirs[d]['jpg'] += 1
    elif i['ext'] == '.png': all_dirs[d]['png'] += 1
    elif i['ext'] == '.svg': all_dirs[d]['svg'] += 1
    if i['is_real_name']: all_dirs[d]['real_name'] += 1
    else: all_dirs[d]['bad_name'] += 1

for d, s in sorted(all_dirs.items()):
    print(f"{d:<35} | Total: {s['total']:<3} | WebP: {s['webp']:<2} | JPG: {s['jpg']:<2} | PNG: {s['png']:<2} | RealName: {s['real_name']:<2} | BadName: {s['bad_name']:<2}")
