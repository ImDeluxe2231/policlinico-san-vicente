import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
assets=json.loads((root/'backend/website/data/full_migration.json').read_text(encoding='utf-8'))['assets']
replaced=0
for path in (root/'frontend/src/approved').rglob('*.tsx'):
    text=path.read_text(encoding='utf-8-sig')
    for asset in assets:
        if not (root/'frontend/public'/asset['file'].lstrip('/')).is_file():continue
        for source in asset['sources']:
            if source in text:
                replaced+=text.count(source)
                text=text.replace(source,asset['file'])
    path.write_text(text,encoding='utf-8')
print(replaced,'referencias a recursos recuperados sustituidas por archivos locales.')
