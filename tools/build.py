#!/usr/bin/env python3
"""Usage: python tools/build.py [index.html]
Applies the layout patch, then splits the single file into dist/ (index.html + css/ + js/)."""
import re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import patch_devspace as P

ROOT = pathlib.Path(__file__).resolve().parent.parent
BANNER = re.compile(r'/\*\s*=+\s*\n\s*(\d+)\.\s*(.+?)\s*\n\s*=+\s*\*/')
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40]

def split(code, ext, outdir):
    outdir.mkdir(parents=True, exist_ok=True)
    marks = list(BANNER.finditer(code))
    chunks = []
    if not marks:
        chunks = [("01-main", code)]
    else:
        pre = code[:marks[0].start()]
        for i, m in enumerate(marks):
            end = marks[i + 1].start() if i + 1 < len(marks) else len(code)
            body = code[m.start():end]
            if i == 0 and pre.strip():
                body = pre + body
            chunks.append((f"{int(m.group(1)):02d}-{slug(m.group(2))}", body))
    names = []
    for name, body in chunks:
        fn = f"{name}.{ext}"
        (outdir / fn).write_text(body.strip() + "\n", encoding="utf-8")
        names.append(fn)
    return names

def main():
    src = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "index.html"
    html = src.read_text(encoding="utf-8")
    dist = ROOT / "dist"
    css_m = re.search(r'<style>(.*?)</style>', html, re.S)
    js_ms = list(re.finditer(r'<script>(.*?)</script>', html, re.S))
    assert css_m and js_ms, "style/script block not found"
    js_m = js_ms[-1]
    css_files = split(css_m.group(1), "css", dist / "css")
    (dist / "css" / "99-layout-patch.css").write_text(P.CSS.strip() + "\n", encoding="utf-8")
    css_files.append("99-layout-patch.css")
    js_files = split(js_m.group(1), "js", dist / "js")
    links = "\n".join(f'  <link rel="stylesheet" href="css/{f}" />' for f in css_files)
    scripts = "\n".join(f'  <script src="js/{f}"></script>' for f in js_files)
    out = html[:css_m.start()] + links + html[css_m.end():]
    js_m = list(re.finditer(r'<script>(.*?)</script>', out, re.S))[-1]
    out = out[:js_m.start()] + scripts + out[js_m.end():]
    (dist / "index.html").write_text(out, encoding="utf-8")
    print("Built:", dist / "index.html", "|", len(css_files), "css,", len(js_files), "js")

if __name__ == "__main__":
    main()
