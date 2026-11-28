import json

with open('scripts/images_report_with_refs.json', encoding='utf-8') as f:
    items = json.load(f)

ref_non_webp = [i for i in items if i['code_refs'] and not i['is_webp'] and i['ext'] != '.svg']

print(f"Total referenced non-webp images to convert: {len(ref_non_webp)}")
for i in ref_non_webp:
    print(f"- {i['rel_path']} ({i['ext']}, {i['size_kb']} KB)")
    for r in i['code_refs']:
        print(f"    ref: {r}")
