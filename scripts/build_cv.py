"""Builds the CV PDF from cv.html (which reads site-data.js).

Run from the repo root:  python scripts/build_cv.py
Output: Omar-Mohamed-AI-Engineer.pdf
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "Omar-Mohamed-AI-Engineer.pdf"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1000, "height": 1200})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto((ROOT / "cv.html").as_uri())
    page.wait_for_selector("#cv h1")
    page.pdf(path=str(OUT), format="A4", print_background=True,
             prefer_css_page_size=True, tagged=True, outline=True)
    browser.close()

if errors:
    raise SystemExit("cv.html raised errors: " + "; ".join(errors))
print("Wrote", OUT.name)
