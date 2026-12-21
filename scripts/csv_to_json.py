import csv
import json
import sys

source, target = sys.argv[1], sys.argv[2]

with open(source, newline="", encoding="utf-8-sig") as f:
    rows = list(csv.DictReader(f))

with open(target, "w", encoding="utf-8") as f:
    json.dump(rows, f, indent=2, ensure_ascii=False)

print(f"Wrote {len(rows)} rows to {target}")