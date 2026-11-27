"""Generar derivados web sin modificar originales ni fotografías archivadas.

Ejecutar con Python y Pillow. Los derivados quedan incluidos en el proyecto;
Pillow no es una dependencia del servidor Django.
"""
import json
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
images = root / 'frontend/public/images'
output = images / 'optimized'
output.mkdir(exist_ok=True)
sources = {
    'recepcion-referencia': 'rediseno/recepcion-referencia.png',
    'vision-referencia': 'rediseno/vision-referencia.png',
    'documentos-referencia': 'rediseno/documentos-referencia.png',
    'instalaciones': 'instalaciones.jpg',
    'atencion': 'atencion.jpg',
    'laboratorio': 'laboratorio.jpg',
    'ecografia': 'ecografia.jpg',
    'logo': 'logo-oficial.png',
}
records = []
for name, source in sources.items():
    original = images / source
    with Image.open(original) as opened:
        image = ImageOps.exif_transpose(opened).convert('RGBA' if 'A' in opened.getbands() else 'RGB')
        sizes = [256] if name == 'logo' else [1280, 640]
        for width in sizes:
            resized = image.copy()
            resized.thumbnail((width, width * 2), Image.Resampling.LANCZOS)
            target = output / f'{name}{"-640" if width == 640 else ""}.webp'
            resized.save(target, 'WEBP', quality=84, method=6)
            with Image.open(target) as verified:
                verified.load()
                assert verified.size == resized.size
            records.append({'source': source, 'file': target.relative_to(images).as_posix(),
                            'original_bytes': original.stat().st_size, 'bytes': target.stat().st_size,
                            'width': resized.width, 'height': resized.height})
(root / 'revision/imagenes-optimizadas.json').write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding='utf-8')
primary = [r for r in records if '-640.webp' not in r['file']]
before, after = sum(r['original_bytes'] for r in primary), sum(r['bytes'] for r in primary)
print(f'{len(primary)} originales conservados. Derivados principales: {before:,} -> {after:,} bytes ({(1-after/before)*100:.1f}% menos).')
