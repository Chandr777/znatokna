"""Validate the published static site before deployment. No network required."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parents[1] / "dist"
origin = "https://xn--80aaogrpbch1b2g.xn--p1ai"
errors = []
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.canon, self.desc, self.titles, self.h1 = set(), [], 0, 0, 0
        self.links, self.json_blocks, self.in_json = [], [], False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            if a['id'] in self.ids: errors.append(f"Duplicate id: {a['id']}")
            self.ids.add(a['id'])
        if tag == 'link' and a.get('rel') == 'canonical': self.canon.append(a.get('href'))
        if tag == 'meta' and a.get('name') == 'description' and a.get('content'): self.desc += 1
        if tag == 'title': self.titles += 1
        if tag == 'h1': self.h1 += 1
        if tag == 'script' and a.get('type') == 'application/ld+json': self.in_json = True
        for key in ('src','href','data-src'):
            if key in a: self.links.append(a[key])
        for key in ('srcset','data-srcset','imagesrcset'):
            if a.get(key):
                self.links.extend(x.strip().split()[0] for x in a[key].split(',') if x.strip())
    def handle_endtag(self, tag):
        if tag == 'script': self.in_json = False
    def handle_data(self, data):
        if self.in_json:
            try: json.loads(data)
            except ValueError: errors.append("Invalid JSON-LD")

urls = [e.text for e in ET.parse(root/'sitemap.xml').iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
if len(urls) != len(set(urls)): errors.append("Duplicate sitemap URLs")
pages = list(root.rglob('index.html'))
for path in pages:
    relative = path.parent.relative_to(root).as_posix()
    route = '/' if relative == '.' else f'/{relative}/'
    expected = origin + route
    p = Page()
    p.feed(path.read_text())
    if p.canon != [expected]: errors.append(f'{route}: canonical {p.canon}')
    if expected not in urls: errors.append(f'{route}: missing from sitemap')
    if p.desc != 1 or p.titles != 1 or p.h1 != 1: errors.append(f'{route}: metadata or H1 count')
    for link in p.links:
        u = urlsplit(link)
        if not u.path or u.scheme or u.netloc: continue
        target = (root / unquote(u.path.lstrip('/'))) if u.path.startswith('/') else path.parent / unquote(u.path)
        if target.is_dir(): target /= 'index.html'
        if not target.exists(): errors.append(f'{route}: missing {link}')
for url in urls:
    if not url.startswith(origin + '/'): errors.append(f'Foreign sitemap URL: {url}')
    elif not (root / url[len(origin):].strip('/') / 'index.html').is_file(): errors.append(f'Missing sitemap page: {url}')
if f'Sitemap: {origin}/sitemap.xml' not in (root/'robots.txt').read_text():
    errors.append('Incorrect sitemap in robots.txt')
if errors:
    print('\n'.join(errors))
    raise SystemExit(1)
print(f'OK: {len(pages)} pages, {len(urls)} sitemap URLs, local links and metadata')
