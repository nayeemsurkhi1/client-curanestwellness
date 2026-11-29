"""Publish the downloaded production site with GitHub Pages project-path support."""
from html import unescape
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "curanestwellness.com"
OUTPUT = ROOT / "dist"
PROJECT_BASE = "/client-curanestwellness"

if not (SOURCE / "index.html").is_file() or not (SOURCE / "assets").is_dir():
    raise SystemExit("Missing curanestwellness.com/index.html or assets directory")

shutil.rmtree(OUTPUT, ignore_errors=True)
shutil.copytree(SOURCE, OUTPUT)

# Include the static admin demo and its assets in the published Pages artifact.
shutil.copy2(ROOT / "admin.html", OUTPUT / "admin.html")
(OUTPUT / "css").mkdir(parents=True, exist_ok=True)
(OUTPUT / "js").mkdir(parents=True, exist_ok=True)
shutil.copy2(ROOT / "css" / "admin.css", OUTPUT / "css" / "admin.css")
shutil.copy2(ROOT / "js" / "admin.js", OUTPUT / "js" / "admin.js")
shutil.copy2(ROOT / "js" / "image-overrides.js", OUTPUT / "js" / "image-overrides.js")
shutil.copy2(ROOT / "clinic-erp.html", OUTPUT / "clinic-erp.html")
shutil.copy2(ROOT / "css" / "clinic-erp.css", OUTPUT / "css" / "clinic-erp.css")
shutil.copy2(ROOT / "js" / "clinic-erp.js", OUTPUT / "js" / "clinic-erp.js")

for name in ("fonts.googleapis.com", "fonts.gstatic.com"):
    if (ROOT / name).is_dir():
        shutil.copytree(ROOT / name, OUTPUT / name, dirs_exist_ok=True)

def repair_static_anchor(match):
    attrs = match.group("attrs")
    body = match.group("body")
    visible = re.sub(r"<!--.*?-->|<[^>]+>", " ", body, flags=re.S)
    visible = " ".join(unescape(visible).split())

    if "<img" in body:
        target = "#top"
    elif visible == "Home":
        target = "#top"
    elif visible == "About":
        target = "#about"
    elif visible == "Services" or visible.startswith("View this therapy"):
        target = "#services"
    elif visible in ("Consultation", "Book Now"):
        target = "#consultation"
    elif visible == "Testimonials":
        target = "#testimonials"
    elif visible == "Blog" or visible.startswith("Read this wellness article"):
        target = "#blog"
    elif visible == "Contact":
        target = "#contact"
    else:
        return match.group(0)

    attrs = re.sub(r'href="index\.html"', f'href="{target}"', attrs, count=1)
    return f"<a{attrs}>{body}</a>"

for path in OUTPUT.rglob("*"):
    if not path.is_file() or path.suffix.lower() not in (".html", ".js", ".css"):
        continue

    content = path.read_text(encoding="utf-8")

    if path.suffix.lower() == ".html":
        content = content.replace(
            'href="../fonts.googleapis.com/',
            'href="fonts.googleapis.com/',
        )
        content = content.replace(
            'src="../www.google.com/maps/q=Bangalore&amp;output=embed"',
            'src="https://www.google.com/maps?q=Bangalore&amp;output=embed"',
        )
        content = re.sub(
            r'<a href="index\.html"(?P<attrs>[^>]*)>(?P<body>.*?)</a>',
            repair_static_anchor,
            content,
            flags=re.S,
        )
        if 'rel="icon"' not in content:
            content = content.replace(
                '<meta name="viewport" content="width=device-width, initial-scale=1" />',
                '<meta name="viewport" content="width=device-width, initial-scale=1" />\n'
                '<link rel="icon" type="image/png" href="assets/curanest-logo-CLrddbc1.png" />',
                1,
            )

    if path.name == "index.html":
        content = content.replace(
            "</body>",
            '<script src="js/image-overrides.js" defer></script></body>',
            1,
        )
        content = content.replace(
            "</nav>",
            '<a href="admin.html" class="text-sm text-forest/80 hover:text-gold transition">Admin Update</a></nav>',
        )

    content = content.replace("/assets/", f"{PROJECT_BASE}/assets/")

    if path.name == "index-MduAJsXI.js":
        old = 'n.update({basepath:"",serializationAdapters:l})'
        new = f'n.update({{basepath:"{PROJECT_BASE}",serializationAdapters:l}})'
        if old not in content:
            raise SystemExit(
                "Expected TanStack Router basepath initialization was not found "
                "in index-MduAJsXI.js; refusing to publish an unpatched bundle."
            )
        content = content.replace(old, new, 1)
        if new not in content:
            raise SystemExit("Failed to apply the GitHub Pages router basepath.")

    path.write_text(content, encoding="utf-8")

(OUTPUT / ".nojekyll").touch()
print(f"Built {OUTPUT} with router basepath {PROJECT_BASE}")
