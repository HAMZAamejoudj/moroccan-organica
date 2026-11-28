import os
import json

with open('scripts/images_report_with_refs.json', encoding='utf-8') as f:
    items = json.load(f)

# Read all json files in supabase_backup/data
db_content = ""
for root, dirs, files in os.walk('supabase_backup/data'):
    for f in files:
        if f.endswith('.json'):
            with open(os.path.join(root, f), encoding='utf-8', errors='ignore') as fp:
                db_content += fp.read() + " "

found_in_db = 0
not_found_in_db = 0

for i in items:
    fname = i['filename']
    name_no_ext = os.path.splitext(fname)[0]
    in_db = (fname in db_content) or (name_no_ext in db_content)
    i['in_db'] = in_db
    if in_db:
        found_in_db += 1
    else:
        not_found_in_db += 1

print(f"Total checked: {len(items)}")
print(f"Found in supabase_backup: {found_in_db}")
print(f"Not found in supabase_backup: {not_found_in_db}")

unreferenced_anywhere = [i for i in items if not i['code_refs'] and not i['in_db']]
print(f"Completely orphaned (not in code and not in DB backup): {len(unreferenced_anywhere)}")

by_d = {}
for i in unreferenced_anywhere:
    d = i['dir']
    by_d[d] = by_d.get(d, 0) + 1
print("Orphaned by dir:", by_d)
