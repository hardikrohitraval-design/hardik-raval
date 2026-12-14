import asyncio, re, shutil, os
from pathlib import Path
from playwright.async_api import async_playwright

OUT = Path("/tmp/static/hardik-times"); 
if OUT.exists(): shutil.rmtree(OUT)
(OUT/"assets").mkdir(parents=True)
PAGES = {"/":"index.html","/story":"story.html","/projects":"projects.html","/desk":"desk.html","/beyond":"beyond.html","/letters":"letters.html"}

GRAB = """() => {
  let css = '';
  for (const sheet of document.styleSheets) {
    try { for (const r of sheet.cssRules) css += r.cssText + '\\n'; } catch (e) {}
  }
  const meta = {};
  meta.title = document.title;
  for (const m of document.querySelectorAll('meta')) {
    const k = m.getAttribute('name') || m.getAttribute('property');
    if (k) meta[k] = m.getAttribute('content');
  }
  const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent);
  const body = document.body.cloneNode(true);
  body.querySelectorAll('script, style, link, vite-error-overlay').forEach(n => n.remove());
  body.querySelectorAll('[data-reveal]').forEach(n => n.classList.remove('is-in'));
  return { css, meta, ld, body: body.innerHTML };
}"""

def esc(s): return (s or "").replace("&","&amp;").replace('"',"&quot;").replace("<","&lt;")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True)
        c = await b.new_context()
        pg = await c.new_page()
        css = ""
        for route, fname in PAGES.items():
            await pg.goto("http://localhost:8080"+route, wait_until="load")
            await pg.wait_for_timeout(2500)
            d = await pg.evaluate(GRAB)
            if len(d["css"]) > len(css): css = d["css"]
            body = d["body"]
            if fname != "index.html":
                # The clock loader plays once, on the front page only.
                body = re.sub(r'<div aria-hidden="true" class="press-loader.*?Setting the type…</p></div>', '', body, flags=re.S)
            # images
            for src in set(re.findall(r'(?:src|data-src)="(/[^"]+\.jpg)[^"]*"', body)):
                name = os.path.basename(src)
                shutil.copy("/dev-server/src/assets/"+name, OUT/"assets"/name)
            body = re.sub(r'(src|data-src)="/[^"]*?/([\w-]+\.jpg)[^"]*"', r'\1="assets/\2"', body)
            body = re.sub(r' data-tsd-source="[^"]*"', '', body)
            for r, f in PAGES.items():
                body = body.replace(f'href="{r}"', f'href="{f}"')
            m = d["meta"]
            head = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(m["title"])}</title>
<meta name="description" content="{esc(m.get("description"))}">
<meta name="author" content="Hardik Raval">
<meta property="og:site_name" content="The Hardik Times">
<meta property="og:title" content="{esc(m.get("og:title"))}">
<meta property="og:description" content="{esc(m.get("og:description"))}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="styles.css">
<script>(function(){{try{{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}}catch(e){{}}}})()</script>
{"".join(f'<script type="application/ld+json">{x}</script>' for x in d["ld"])}
</head>
<body>
'''
            (OUT/fname).write_text(head + body + '\n<script src="site.js"></script>\n</body>\n</html>\n')
            print(fname, len(body))
        (OUT/"styles.css").write_text(css)
        print("css", len(css))
        await b.close()
asyncio.run(main())

(OUT/"site.js").write_text(r'''// The Hardik Times — interactions for the static edition.
(function () {
  var root = document.documentElement;

  // Day / night edition
  var toggle = document.querySelector("[data-theme-toggle]");
  var label = document.querySelector("[data-theme-label]");
  function paint() { if (label) label.textContent = root.classList.contains("dark") ? "Day edition" : "Night edition"; }
  paint();
  if (toggle) toggle.addEventListener("click", function () {
    var dark = root.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
    paint();
  });

  // Headline and block reveals
  var revealables = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }

  // Project category filters
  var filters = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("article[data-category]");
  var count = document.querySelector("[data-filter-count]");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter"), shown = 0;
      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      cards.forEach(function (card) {
        var show = f === "All" || card.getAttribute("data-category") === f;
        card.hidden = !show;
        card.style.display = show ? "" : "none";
        if (show) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? " story" : " stories");
    });
  });

  // Read More article panels
  document.querySelectorAll("[data-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById("panel-" + btn.getAttribute("data-open"));
      if (panel && panel.showModal) panel.showModal();
    });
  });
  document.querySelectorAll("dialog").forEach(function (panel) {
    panel.addEventListener("click", function (e) { if (e.target === panel) panel.close(); });
  });

  // Project galleries
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var main = gallery.querySelector("[data-gallery-main]");
    var caption = gallery.querySelector("[data-gallery-caption]");
    var thumbs = gallery.querySelectorAll("[data-gallery-thumb]");
    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        thumbs.forEach(function (t) { t.setAttribute("aria-pressed", String(t === thumb)); });
        if (main) { main.src = thumb.getAttribute("data-src"); main.alt = thumb.getAttribute("data-alt") || ""; }
        if (caption) caption.textContent = thumb.getAttribute("data-caption") || "";
      });
    });
  });

  // Back to top
  var top = document.querySelector("[data-back-to-top]");
  if (top) {
    var hidden = ["pointer-events-none", "translate-y-3", "opacity-0"], visible = ["translate-y-0", "opacity-100"];
    var onScroll = function () {
      var show = window.scrollY > 600;
      hidden.forEach(function (c) { top.classList.toggle(c, !show); });
      visible.forEach(function (c) { top.classList.toggle(c, show); });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  // Letters to the Editor: opens the visitor's email app. Set data-to on the form to your address.
  var form = document.querySelector("[data-letter-form]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var to = form.getAttribute("data-to");
    if (!to || !form.reportValidity()) return;
    var name = form.elements.name.value.trim(), email = form.elements.email.value.trim(), message = form.elements.message.value.trim();
    window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Letter to the Editor from " + name) +
      "&body=" + encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
  });
})();
''')
(OUT/".nojekyll").write_text("")
shutil.copy("/dev-server/public/favicon.svg", OUT/"favicon.svg")
(OUT/"README.txt").write_text("""THE HARDIK TIMES — static edition for GitHub Pages

1. Open your GitHub repository (for example haedik-portfolio).
2. Upload EVERYTHING in this folder to the top level of the repository:
   index.html, the other .html pages, styles.css, site.js, favicon.svg, .nojekyll and the assets folder.
3. In the repository: Settings > Pages > Source: "Deploy from a branch", branch "main", folder "/ (root)".
4. Your site appears at https://<your-username>.github.io/<repository-name>/

To change a project picture, replace the matching file inside the assets folder (keep the same file name).
""")
