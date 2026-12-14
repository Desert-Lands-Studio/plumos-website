#!/usr/bin/env python3
"""Post-process the built site (default _site): page descriptions, canonical and
hreflang links, Open Graph tags, sitemap.xml and robots.txt.

Usage: scripts/seo.py [site-dir]
"""
import datetime, html, pathlib, re, sys

BASE = "https://desert-lands-studio.github.io/plumos-website/"
DESC = {
    "ru": "PlumOS: операционная система на Rust. Документация, Release Notes и состояние проекта.",
    "en": "PlumOS: an operating system written in Rust. Documentation, release notes and project status.",
}
SKIP = {"print.html", "toc.html", "404.html"}
SKIP_PREFIX = ("google",)   # search-engine ownership files stay untouched

root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "_site")
today = datetime.date.today().isoformat()
pages = {}
for p in sorted(root.rglob("*.html")):
    rel = p.relative_to(root).as_posix()
    if p.name in SKIP or p.name.startswith(SKIP_PREFIX):
        continue
    pages[rel] = p

def url(rel):
    return BASE + ("" if rel == "index.html" else rel)

urls = []
for rel, p in pages.items():
    text = p.read_text(encoding="utf-8")
    lang = rel.split("/")[0] if rel.split("/")[0] in DESC else None
    m = re.search(r"<title>(.*?)</title>", text, re.S)
    title = html.unescape(m.group(1)).strip() if m else "PlumOS"
    desc = DESC[lang] if lang else DESC["ru"] + " " + DESC["en"]
    tags = []
    if lang and 'name="description" content=""' in text:
        text = text.replace('<meta name="description" content="">', '<meta name="description" content="%s">' % html.escape(desc, quote=True))
    tags.append('<link rel="canonical" href="%s">' % url(rel))
    if lang:
        other = "en" if lang == "ru" else "ru"
        twin = other + rel[len(lang):]
        if twin in pages:
            tags.append('<link rel="alternate" hreflang="%s" href="%s">' % (lang, url(rel)))
            tags.append('<link rel="alternate" hreflang="%s" href="%s">' % (other, url(twin)))
    tags += [
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="PlumOS">',
        '<meta property="og:title" content="%s">' % html.escape(title, quote=True),
        '<meta property="og:description" content="%s">' % html.escape(desc, quote=True),
        '<meta property="og:url" content="%s">' % url(rel),
        '<meta property="og:image" content="%sog.png">' % BASE,
        '<meta name="twitter:card" content="summary_large_image">',
    ]
    block = "\n".join(tags) + "\n"
    urls.append(rel)
    if 'rel="canonical"' in text:
        continue
    text = text.replace("</head>", block + "</head>", 1)
    p.write_text(text, encoding="utf-8")

sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for rel in urls:
    sm.append("  <url><loc>%s</loc><lastmod>%s</lastmod></url>" % (url(rel), today))
sm.append("</urlset>")
(root / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
(root / "robots.txt").write_text("User-agent: *\nAllow: /\n\nSitemap: %ssitemap.xml\n" % BASE, encoding="utf-8")
print("seo: %d pages, sitemap.xml, robots.txt" % len(urls))
