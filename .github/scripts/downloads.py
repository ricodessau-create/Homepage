"""Prüft die Download-Liste und ergänzt die Dateigrößen vor dem Veröffentlichen."""
import json
import re
import sys
from pathlib import Path

folder = Path(sys.argv[1])
list_file = folder / "liste.json"
PAGE_FILES = {"index.html", "downloads.js", "liste.json"}

try:
    items = json.loads(list_file.read_text(encoding="utf-8"))
except ValueError as err:
    sys.exit(f"liste.json ist kein gültiges JSON: {err}")
if not isinstance(items, list):
    sys.exit("liste.json muss eine Liste [ ... ] sein.")

errors = []
for number, item in enumerate(items, 1):
    if not isinstance(item, dict):
        errors.append(f"Eintrag {number}: muss in {{ ... }} stehen.")
        continue
    wrong = [key for key, value in item.items() if key != "groesse" and not isinstance(value, str)]
    if wrong:
        errors.append(f"Eintrag {number}: Text in Anführungszeichen erwartet bei {', '.join(wrong)}.")
        continue
    if not item.get("titel"):
        errors.append(f"Eintrag {number}: 'titel' fehlt.")
    if item.get("datum") and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", item["datum"]):
        errors.append(f"Eintrag {number}: 'datum' muss JJJJ-MM-TT sein.")
    name = item.get("datei", "")
    if not name or "/" in name or "\\" in name or name in PAGE_FILES:
        errors.append(f"Eintrag {number}: 'datei' muss ein Dateiname aus public/downloads/ sein, keine Adresse.")
    elif not (folder / name).is_file():
        errors.append(f"Eintrag {number}: Datei '{name}' fehlt in public/downloads/ (Groß-/Kleinschreibung beachten).")
    else:
        item["groesse"] = (folder / name).stat().st_size

if errors:
    sys.exit("\n".join(errors))
list_file.write_text(json.dumps(items, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"{len(items)} Download(s) geprüft.")
