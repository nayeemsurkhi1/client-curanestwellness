"""Publish the downloaded production site without overwriting its source files."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'curanestwellness.com'
OUTPUT = ROOT / 'dist'
if not (SOURCE / 'index.html').is_file() or not (SOURCE / 'assets').is_dir():
    raise SystemExit('Missing curanestwellness.com/index.html or assets directory')
shutil.rmtree(OUTPUT, ignore_errors=True)
shutil.copytree(SOURCE, OUTPUT)
for name in ('fonts.googleapis.com', 'fonts.gstatic.com'):
    if (ROOT / name).is_dir():
        shutil.copytree(ROOT / name, OUTPUT / name, dirs_exist_ok=True)
for path in OUTPUT.rglob('*'):
    if not path.is_file() or path.suffix.lower() not in ('.html', '.js', '.css'):
        continue
    content = path.read_text(encoding='utf-8')
    if path.suffix.lower() == '.html':
        content = content.replace('href="../fonts.googleapis.com/', 'href="fonts.googleapis.com/')
        content = content.replace('src="../www.google.com/maps/q=Bangalore&amp;output=embed"',
                                  'src="https://www.google.com/maps?q=Bangalore&amp;output=embed"')
        content = content.replace('href="index.html"', 'href="./"')
    content = content.replace('/assets/', '/client-curanestwellness/assets/')
    path.write_text(content, encoding='utf-8')
(OUTPUT / '.nojekyll').touch()
print(f'Built {OUTPUT}')
