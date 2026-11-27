import json
from pathlib import Path
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parents[1];archive=root.parent/'extraccion-publica-2026-10-15'
assets=json.loads((archive/'auditoria/recursos.json').read_text(encoding='utf-8'))
selected=[28,36,38,39,40,41,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,65,66,67,68,69,70,71,72,73,74,76,77,79,80,85,89,90,96,97,98,99,103,112,113,115,116,117,131,132,133,134,135,136,137,138,139]
sheet=Image.new('RGB',(1000,((len(selected)+4)//5)*145),'#e8eef4');draw=ImageDraw.Draw(sheet)
for i,index in enumerate(selected):
    item=assets[index];im=Image.open(archive/item['file']).convert('RGB');im.thumbnail((185,115))
    x=(i%5)*200;y=(i//5)*145;sheet.paste(im,(x+(200-im.width)//2,y));draw.text((x+8,y+120),f"{index}: {item['url'].split('/')[-1][:20]}",fill='#132d4d')
out=root/'revision/contact-sheet.jpg';out.parent.mkdir(exist_ok=True);sheet.save(out)
