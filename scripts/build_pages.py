"""Publish the downloaded production site with GitHub Pages project-path support."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "curanestwellness.com"
OUTPUT = ROOT / "dist"
PROJECT_BASE = "/client-curanestwellness"

if not (SOURCE / "index.html").is_file() or not (SOURCE / "assets").is_dir():
    raise SystemExit("Missing curanestwellness.com/index.html or assets directory")

shutil.rmtree(OUTPUT, ignore_errors=True)
shutil.copytree(SOURCE, OUTPUT)

for name in ("fonts.googleapis.com", "fonts.gstatic.com"):
    if (ROOT / name).is_dir():
        shutil.copytree(ROOT / name, OUTPUT / name, dirs_exist_ok=True)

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
        content = content.replace('href="index.html"', 'href="./"')

    # Vite assets are served from the GitHub Pages project subpath.
    content = content.replace("/assets/", f"{PROJECT_BASE}/assets/")

    # TanStack Router must strip the GitHub Pages project prefix before
    # matching the application's "/" homepage route. Without this,
    # hydration has only the root match and throws "Invariant failed".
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
