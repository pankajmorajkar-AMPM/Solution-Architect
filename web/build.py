# Combines web/app.html + web/content.js into the Android asset (single offline file)
import pathlib
root = pathlib.Path(__file__).parent
html = (root / "app.html").read_text(encoding="utf-8")
content = (root / "content.js").read_text(encoding="utf-8") + "\n" + (root / "extras.js").read_text(encoding="utf-8")
out = html.replace("/*CONTENT*/", content)
dst = root.parent / "app" / "src" / "main" / "assets" / "index.html"
dst.write_text(out, encoding="utf-8")
print("wrote", dst, len(out), "bytes")
