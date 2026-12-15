"""Merge the static GitHub Pages package into ONE self-contained index.html.

Run scripts/export_static.py first. Every page becomes a section of the same file
(switched with #/page links), and the stylesheet, script and pictures are embedded.
"""
import base64, io, json, re
from pathlib import Path
from PIL import Image

SRC = Path("/tmp/static/hardik-times")
OUT = Path("/tmp/static/single/index.html")
OUT.parent.mkdir(parents=True, exist_ok=True)
PAGES = {"index.html": "front", "story.html": "story", "projects.html": "projects",
         "desk.html": "desk", "beyond.html": "beyond", "letters.html": "letters"}

def main_of(html):
    a = html.index("<main"); b = html.rindex("</main>") + len("</main>")
    return a, b

shell = (SRC / "index.html").read_text()
titles, mains = {}, []
for fname, key in PAGES.items():
    html = (SRC / fname).read_text()
    titles[key] = re.search(r"<title>(.*?)</title>", html, re.S).group(1).replace("&amp;", "&")
    a, b = main_of(html)
    m = html[a:b]
    hidden = "" if key == "front" else " hidden"
    ident = ' id="main"' if key == "front" else ""
    m = re.sub(r'<main id="main"', f'<main{ident} data-page="{key}"{hidden}', m, count=1)
    mains.append(m)

a, b = main_of(shell)
doc = shell[:a] + "\n".join(mains) + shell[b:]

# Page links become in-file links; the menu highlight is handled by the script.
for fname, key in PAGES.items():
    doc = doc.replace(f'href="{fname}"', f'href="#/{key}" data-goto="{key}"')
doc = doc.replace('href="#main"', 'href="#/front" data-goto="front"')
doc = doc.replace(' aria-current="page"', '').replace(' data-status="active"', '')
doc = doc.replace(' border-foreground! font-semibold"', '"')

# Pictures: stored once, shrunk for the web, and attached by the script.
images = {}
for name in sorted(set(re.findall(r'assets/([\w-]+\.jpg)', doc))):
    im = Image.open(SRC / "assets" / name).convert("L")
    im.thumbnail((820, 820))
    buf = io.BytesIO(); im.save(buf, "JPEG", quality=58, optimize=True)
    images[name] = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()
BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
doc = re.sub(r'(<img[^>]*?) src="assets/([\w-]+\.jpg)"', lambda m: f'{m.group(1)} src="{BLANK}" data-img="{m.group(2)}"', doc)
doc = re.sub(r'data-src="assets/([\w-]+\.jpg)"', r'data-src="\1"', doc)
doc = doc.replace(' loading="lazy"', '')
assert "assets/" not in doc, "an image reference was missed"

favicon = "data:image/svg+xml;base64," + base64.b64encode((SRC / "favicon.svg").read_bytes()).decode()
doc = doc.replace('<link rel="icon" href="favicon.svg" type="image/svg+xml">', f'<link rel="icon" href="{favicon}" type="image/svg+xml">')
css = (SRC / "styles.css").read_text() + "\nmain[hidden]{display:none!important}\n"
doc = doc.replace('<link rel="stylesheet" href="styles.css">', "<style>\n" + css + "</style>")

site_js = (SRC / "site.js").read_text()
site_js = site_js.replace('main.src = thumb.getAttribute("data-src");', 'main.src = IMAGES[thumb.getAttribute("data-src")] || "";')
ACTIVE = ["border-foreground!", "font-semibold"]
pages_js = r'''
// One-file edition: pictures are embedded once and every page is a section of this file.
var IMAGES = __IMAGES__;
document.querySelectorAll("img[data-img]").forEach(function (img) { img.src = IMAGES[img.getAttribute("data-img")] || ""; });
(function () {
  var TITLES = __TITLES__, ACTIVE = __ACTIVE__;
  var sheets = document.querySelectorAll("main[data-page]");
  function current() { var k = location.hash.replace(/^#\/?/, ""); return TITLES[k] ? k : "front"; }
  function show(scroll) {
    var key = current();
    sheets.forEach(function (m) { m.hidden = m.getAttribute("data-page") !== key; });
    document.querySelectorAll('nav[aria-label="Sections"] a[data-goto]').forEach(function (a) {
      var on = a.getAttribute("data-goto") === key;
      ACTIVE.forEach(function (c) { a.classList.toggle(c, on); });
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = TITLES[key];
    if (scroll) window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", function () { show(true); });
  show(false);
})();
'''.replace("__IMAGES__", json.dumps(images)).replace("__TITLES__", json.dumps(titles, ensure_ascii=False)).replace("__ACTIVE__", json.dumps(ACTIVE))
doc = doc.replace('<script src="site.js"></script>', "<script>" + pages_js + site_js + "</script>")
OUT.write_text(doc)
print("index.html", round(len(doc.encode()) / 1024), "KB,", len(images), "pictures")
