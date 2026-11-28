import json

with open('scripts/images_report_with_refs.json', encoding='utf-8') as f:
    items = json.load(f)

for i in items:
    if 'slider' in i['dir']:
        print(f"{i['filename']:<30} -> refs: {len(i['code_refs'])} | {i['code_refs']}")
