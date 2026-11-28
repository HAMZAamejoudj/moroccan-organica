import json

with open('scripts/images_report.json', encoding='utf-8') as f:
    data = json.load(f)

items = data['items']

def print_group(title, filter_fn):
    filtered = [i for i in items if filter_fn(i)]
    print(f"\n{'='*70}\n{title} ({len(filtered)} images)\n{'='*70}")
    for i in filtered[:25]:
        webp_mark = "✅ WebP" if i['is_webp'] else f"❌ {i['ext'].upper()}"
        name_mark = "✅ Smiya Ha9iqiya" if i['is_real_name'] else f"❌ {i['reason']}"
        print(f"- {i['filename']} [{i['dir']}] | {webp_mark} | {name_mark} | ({i['size_kb']} KB)")
    if len(filtered) > 25:
        print(f"... and {len(filtered)-25} more")

print_group("1. PARFAIT: WebP + Smiya Ha9iqiya", lambda x: x['status_tag'] == 'PERFECT')
print_group("2. KHASSHA FORMAT: Smiya Ha9iqiya walakin machi WebP", lambda x: x['status_tag'] == 'CONVERT_TO_WEBP')
print_group("3. KHASSHA SMIYA: WebP walakin smiya khayba/generic", lambda x: x['status_tag'] == 'RENAME_ONLY')
print_group("4. KHASSHA SMIYA + FORMAT: Machi WebP + Smiya khayba/random", lambda x: x['status_tag'] == 'RENAME_AND_CONVERT')
