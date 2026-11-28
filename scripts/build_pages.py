"""Build the clean CuraNest HTML/CSS/JS site for GitHub Pages."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "dist"

REQUIRED_FILES = [
    ROOT / "index.html",
    ROOT / "admin.html",
    ROOT / "css" / "styles.css",
    ROOT / "css" / "admin.css",
    ROOT / "js" / "script.js",
    ROOT / "js" / "admin.js",
]

for file in REQUIRED_FILES:
    if not file.is_file():
        raise SystemExit(f"Required website file is missing: {file.relative_to(ROOT)}")

shutil.rmtree(OUTPUT, ignore_errors=True)
OUTPUT.mkdir(parents=True)

for file in REQUIRED_FILES:
    destination = OUTPUT / file.relative_to(ROOT)
    destination.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(file, destination)

for name in ("robots.txt", "sitemap.xml"):
    source = ROOT / name
    if source.is_file():
        shutil.copy2(source, OUTPUT / name)

# Copy optional local media if the client adds approved assets to the repository.
assets = ROOT / "assets"
if assets.is_dir():
    shutil.copytree(assets, OUTPUT / "assets", dirs_exist_ok=True)

(OUTPUT / ".nojekyll").touch()
print(f"CuraNest website build completed: {OUTPUT}")
