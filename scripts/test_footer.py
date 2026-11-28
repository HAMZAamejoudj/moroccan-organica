import json

with open('scripts/images_report_with_refs.json', encoding='utf-8') as f:
    items = json.load(f)

for i in items:
    if '62a382de6209494ec2b17086' in i['filename']:
        print(i)
