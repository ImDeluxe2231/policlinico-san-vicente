"""Respaldar SQLite local y comprobar restauración en memoria, sin sobrescribir datos."""
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = root / 'backend/db.sqlite3'
if not source.is_file():
    raise SystemExit('No existe la base local. Inicia el proyecto antes de crear el respaldo.')
directory = root / 'backend/local-backups'
directory.mkdir(exist_ok=True)
target = directory / ('san-vicente-' + datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ') + '.sqlite3')
with sqlite3.connect(source.as_uri() + '?mode=ro', uri=True) as original:
    with sqlite3.connect(target) as backup:
        original.backup(backup)
        assert backup.execute('PRAGMA integrity_check').fetchone()[0] == 'ok'
        with sqlite3.connect(':memory:') as restored:
            backup.backup(restored)
            assert restored.execute('PRAGMA integrity_check').fetchone()[0] == 'ok'
            assert backup.execute('SELECT COUNT(*) FROM sqlite_master').fetchone() == restored.execute('SELECT COUNT(*) FROM sqlite_master').fetchone()
print('Respaldo local creado y restauración en memoria comprobada: ' + target.name)
print('Contiene datos privados: conservar fuera de Git y proteger su acceso.')
