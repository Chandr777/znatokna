"""Generate raster versions of the site's window mark and certificate preview."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1] / "dist"
dark, lime = "#20271f", "#c1e779"

def icon(size):
    scale = size * 4 / 64
    im = Image.new("RGBA", (size*4, size*4))
    d = ImageDraw.Draw(im)
    def box(coords):
        return tuple(round(v*scale) for v in coords)
    d.rounded_rectangle(box((0,0,64,64)), radius=round(14*scale), fill=dark)
    for points in [(17,11,47,11,47,53,17,53,17,11), (32,11,32,53), (17,28,47,28), (38,35,38,42)]:
        d.line(box(points), fill=lime, width=max(1,round(3*scale)), joint="curve")
    return im.resize((size,size), Image.Resampling.LANCZOS)

for name, size in [("favicon-48.png",48),("favicon-96.png",96),("apple-touch-icon.png",180)]:
    icon(size).save(root/name, optimize=True)
icon(64).save(root/"favicon.ico", sizes=[(16,16),(32,32),(48,48),(64,64)])

canvas=Image.new("RGB",(1200,630),dark)
canvas.paste(icon(144),(72,72),icon(144))
d=ImageDraw.Draw(canvas)
fontpath="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
boldpath="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
d.text((242,91),"Знатные окна",font=ImageFont.truetype(boldpath,56),fill="white")
d.line((72,270,1128,270),fill=lime,width=3)
d.text((72,320),"Сертификаты",font=ImageFont.truetype(boldpath,76),fill="white")
d.text((74,440),"Документы Alumark и VEKA",font=ImageFont.truetype(fontpath,38),fill=lime)
canvas.save(root/"certificates-preview.png", optimize=True)
