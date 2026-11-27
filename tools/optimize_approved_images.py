import json,re
from pathlib import Path
from PIL import Image,ImageOps,ImageSequence
root=Path(__file__).resolve().parents[1]
source=root/'referencias/diseno-aprobado/public/images'
target=root/'frontend/public/images/approved'
records=[]
for file in sorted(source.iterdir()):
    if file.suffix.lower() not in {'.png','.jpg','.jpeg','.gif'}:continue
    result=target/(file.stem+'.webp')
    with Image.open(file) as image:
        if file.suffix.lower()=='.gif':
            frames=[];durations=[]
            for frame in ImageSequence.Iterator(image):
                copy=frame.convert('RGBA');copy.thumbnail((720,720),Image.Resampling.LANCZOS)
                frames.append(copy);durations.append(frame.info.get('duration',100))
            frames[0].save(result,'WEBP',save_all=True,append_images=frames[1:],duration=durations,loop=0,quality=72,method=4)
        else:
            copy=ImageOps.exif_transpose(image).convert('RGBA' if 'A' in image.getbands() else 'RGB')
            width=640 if file.stem.startswith(('client','brand','dental')) else 1440
            copy.thumbnail((width,width*2),Image.Resampling.LANCZOS)
            copy.save(result,'WEBP',quality=84,method=6)
    with Image.open(result) as checked:checked.load()
    records.append({'original':file.name,'derivative':result.name,'before':file.stat().st_size,'after':result.stat().st_size})
for file in (root/'frontend/src/approved').rglob('*'):
    if file.suffix not in {'.tsx','.css'}:continue
    text=file.read_text(encoding='utf-8-sig')
    text=re.sub(r'(/images/approved/[^"\s()<>]+?)\.(?:png|jpe?g|gif)',r'\1.webp',text)
    file.write_text(text,encoding='utf-8')
(root/'revision/imagenes-diseno-aprobado.json').write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf-8')
print(len(records),'derivados creados. Bytes:',sum(r['before'] for r in records),'->',sum(r['after'] for r in records))
