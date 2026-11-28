import os
import json

with open('scripts/images_report.json', encoding='utf-8') as f:
    data = json.load(f)

items = data['items']

# Read all code files in src/
src_files_content = {}
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith(('.ts', '.tsx', '.json', '.js', '.jsx', '.css')):
            p = os.path.join(root, f)
            with open(p, encoding='utf-8', errors='ignore') as fp:
                src_files_content[p] = fp.read()

# Check references for each item
ref_stats = {'referenced': 0, 'not_referenced': 0}
for item in items:
    fname = item['filename']
    refs = []
    for p, content in src_files_content.items():
        if fname in content:
            refs.append(p)
    item['code_refs'] = refs
    if refs:
        ref_stats['referenced'] += 1
    else:
        ref_stats['not_referenced'] += 1

print(f"Total images checked: {len(items)}")
print(f"Referenced in src/: {ref_stats['referenced']}")
print(f"NOT referenced in src/: {ref_stats['not_referenced']}")

with open('scripts/images_report_with_refs.json', 'w', encoding='utf-8') as f:
    json.dump(items, f, indent=2, ensure_ascii=False)
