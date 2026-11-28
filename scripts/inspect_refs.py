import json

with open('scripts/images_report_with_refs.json', encoding='utf-8') as f:
    items = json.load(f)

print("--- REFERENCED NON-WEBP IMAGES IN SRC/ ---")
ref_non_webp = [i for i in items if i['code_refs'] and not i['is_webp'] and i['ext'] != '.svg']
print(f"Total: {len(ref_non_webp)}")
by_dir = {}
for i in ref_non_webp:
    d = i['dir']
    by_dir[d] = by_dir.get(d, 0) + 1

for d, c in sorted(by_dir.items(), key=lambda x: -x[1]):
    print(f"  {d}: {c} files")

print("\n--- NON-REFERENCED IMAGES IN SRC/ ---")
not_ref = [i for i in items if not i['code_refs']]
print(f"Total: {len(not_ref)}")
by_dir_not_ref = {}
for i in not_ref:
    d = i['dir']
    by_dir_not_ref[d] = by_dir_not_ref.get(d, 0) + 1

for d, c in sorted(by_dir_not_ref.items(), key=lambda x: -x[1]):
    print(f"  {d}: {c} files")
