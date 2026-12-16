"""One-time, repeatable optimization of the static site. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageOps
import hashlib, json, re

root = Path(__file__).resolve().parents[1] / "dist"
media = root / "media"
media.mkdir(exist_ok=True)
base = "https://xn--80aaogrpbch1b2g.xn--p1ai"

def webp(source, widths):
    with Image.open(root / source) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        result = []
        for width in widths:
            w = min(width, image.width)
            im = image.resize((w, round(image.height*w/image.width)), Image.Resampling.LANCZOS)
            import io
            buf = io.BytesIO()
            im.save(buf, "WEBP", quality=82, method=6)
            data = buf.getvalue()
            name = f"{Path(source).stem}-{w}-{hashlib.sha256(data).hexdigest()[:10]}.webp"
            (media / name).write_bytes(data)
            result.append((w, "/media/" + name))
        return result

slides = [webp(f"slide{i}.jpg", [768, 1344]) for i in range(1,6)]
def srcset(items):
    return ", ".join(f"{url} {width}w" for width,url in items)

home = root / "index.html"
s = home.read_text()
if 'data-optimized-slides' not in s:
    first = slides[0]
    s = s.replace('<link rel="preload" href="slide1.jpg" as="image" fetchpriority="high">',
        f'<link rel="preload" href="{first[-1][1]}" imagesrcset="{srcset(first)}" imagesizes="100vw" as="image" fetchpriority="high">')
    for i, items in enumerate(slides,1):
        if i == 1:
            s = s.replace('class="hero-slide active" src="slide1.jpg"',
                f'class="hero-slide active" src="{items[-1][1]}" srcset="{srcset(items)}" sizes="100vw" data-optimized-slides="true"')
        else:
            s = s.replace(f'class="hero-slide" src="slide{i}.jpg"',
                f'class="hero-slide" data-src="{items[-1][1]}" data-srcset="{srcset(items)}" data-sizes="100vw"')
    approach = webp("approach-garden.png", [640, 1344])
    s = s.replace('src="approach-garden.png" alt=',
        f'src="{approach[-1][1]}" srcset="{srcset(approach)}" sizes="(max-width: 700px) 100vw, 55vw" alt=')
    s = s.replace('<video controls preload="metadata"', '<video controls preload="none"')
    s = s.replace('app.js?v=22', 'app.js?v=23')
    home.write_text(s)

for folder, title in [
    ("alyuminievye-okna","Алюминиевые окна"),
    ("plastikovye-okna","Пластиковые окна"),
    ("razdvizhnye-dveri","Раздвижные алюминиевые двери")]:
    path = root / folder / "index.html"
    html = path.read_text()
    if 'id="page-structured-data"' in html: continue
    url = f"{base}/{folder}/"
    graph = {"@context":"https://schema.org","@graph":[
        {"@type":"WebPage","@id":url+"#webpage","url":url,"name":title,
         "inLanguage":"ru","isPartOf":{"@id":base+"/#website"},
         "breadcrumb":{"@id":url+"#breadcrumb"}},
        {"@type":"BreadcrumbList","@id":url+"#breadcrumb","itemListElement":[
            {"@type":"ListItem","position":1,"name":"Главная","item":base+"/"},
            {"@type":"ListItem","position":2,"name":title,"item":url}]}]}
    block = '<script id="page-structured-data" type="application/ld+json">'+json.dumps(graph,ensure_ascii=False).replace("<","\\u003c")+'</script>\n'
    html = html.replace("</head>",block+"</head>",1)
    path.write_text(html)
