# /// script
# requires-python = ">=3.10"
# dependencies = ["segno"]
# ///
"""Build the subway flyer: uv run materials/flyers/subway-flyer/build.py

Writes subway-flyer.pdf next to this file (11 x 17 in, scales down to Letter).
Needs Google Chrome. Colors come from site/assets/css/tokens.css.
"""
import math, os, pathlib, subprocess, tempfile

import segno

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / "subway-flyer.pdf"
TOKENS = (HERE.parents[2] / "site/assets/css/tokens.css").read_text()
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
LUMA = "https://luma.com/nyclean"
W = 1056                      # page width, CSS px (96 per inch)

APPLE = ("M369 222 C330 205 290 196 244 196 C140 196 72 285 72 405 C72 560 175 717 275 717 "
         "C315 717 335 695 370 695 C405 695 425 717 466 717 C566 717 667 560 667 405 "
         "C667 285 600 196 498 196 C450 196 410 213 393 222 C385 226 377 226 369 222 Z")
STEM = "M346 75 H393 V230 H346 Z"
LEAF = "M413 191 C413 95 490 25 614 40 C606 140 535 200 413 191 Z"


def apple(transform="", offset=(62, 51)):
    return (f'<g transform="{transform}">'
            f'<path d="{APPLE}" transform="translate({offset[0]} {offset[1]})" fill="var(--accent-2)"/>'
            f'<path d="{APPLE}{LEAF}" fill="var(--accent)"/><path d="{STEM}" fill="var(--accent)"/></g>')


def rounded(points, radius, closed=False):
    """Path data through points, with the turns rounded."""
    n, d = len(points), []
    for i, (x, y) in enumerate(points):
        if not closed and i in (0, n - 1):
            d.append(f"{'L' if d else 'M'}{x} {y}")
            continue
        ends = []
        for px, py in (points[i - 1], points[(i + 1) % n]):
            length = math.hypot(px - x, py - y)
            t = min(radius, length / 2) / length
            ends.append(f"{x + (px - x) * t:.1f} {y + (py - y) * t:.1f}")
        d.append(f"{'L' if d else 'M'}{ends[0]} Q{x} {y} {ends[1]}")
    return " ".join(d) + ("Z" if closed else "")


def track(points, color):
    """A subway line through points."""
    d = rounded(points, 44)
    return f'<path d="{d}" fill="none" stroke="var({color})" stroke-width="13"/>'


def subway_map():
    """Each line is a field, and every line stops at NYC Lean, in the Village.

    Routes loosely follow the real ones: blue the E, ending downtown, orange the
    B/D, yellow the N/W from Astoria, white the L.
    """
    # The real shorelines, squared off to straight edges and 45 degree turns.
    manhattan = [(84, 318), (210, 318), (210, 340), (424, 554), (424, 960), (284, 1100), (236, 1100), (236, 940),
                 (128, 832), (128, 440), (84, 396)]
    brooklyn_queens = [(1120, 460), (620, 460), (480, 600), (480, 980), (410, 1050), (410, 1190), (510, 1290),
                       (1120, 1290)]
    out = [f'<path class="land" d="{rounded(shore, 14, closed=True)}"/>'
           for shore in (manhattan, brooklyn_queens)]
    out += [track([(180, 860), (944, 860)], "--paper"),
            track([(320, 520), (320, 930), (590, 1200), (944, 1200)], "--accent"),
            track([(944, 540), (700, 540), (580, 660), (440, 660), (344, 756), (344, 920), (454, 1030), (944, 1030)], "--accent-2"),
            track([(190, 400), (190, 500), (296, 606), (296, 1030)], "--accent-3")]
    stations = [  # x, y, name, label x, y, anchor; each line keeps to one theme, in order
        # math
        (944, 540, "Number theory", 968, 502, "end"), (640, 600, "Algebra", 668, 624, "start"),
        (944, 1030, "Topology", 968, 992, "end"),
        # foundations
        (320, 520, "Logic", 350, 530, "start"), (944, 1200, "Category theory", 968, 1162, "end"),
        # software
        (190, 400, "Compilers", 222, 410, "start"), (296, 1030, "Verified software", 296, 1078, "middle"),
        # AI
        (180, 860, "Automation", 180, 822, "middle"), (944, 860, "AI", 968, 822, "end"),
    ]
    for x, y, name, tx, ty, anchor in stations:
        out.append(f'<circle cx="{x}" cy="{y}" r="12" class="stop"/>'
                   f'<text class="name" x="{tx}" y="{ty}" text-anchor="{anchor}">{name}</text>')
    # Type theory is a transfer between the foundations and software lines.
    out.append('<rect x="278" y="676" width="60" height="28" rx="14" class="stop"/>'
               '<text class="name" x="256" y="700" text-anchor="end">Type theory</text>')
    out.append('<circle cx="320" cy="860" r="46" fill="var(--ink)"/><circle cx="320" cy="860" r="36" fill="none" '
               'stroke="var(--paper)" stroke-width="9"/><text class="hub" x="394" y="832">NYC Lean</text>')
    return f'<svg class="map" viewBox="0 0 {W} 1376">{"".join(out)}</svg>'


CSS = """
@page { size: 11in 17in; margin: 0; }
* { box-sizing: border-box; margin: 0; }
html { -webkit-print-color-adjust: exact; }
body { width: 1056px; height: 1632px; position: relative; overflow: hidden;
  background: var(--ink); color: var(--paper); font: 400 22px/1.42 var(--body); }
svg text { font-variant-ligatures: none !important; white-space: pre; }
body > * { position: absolute; }
.brand { left: 88px; top: 84px; display: flex; align-items: center; gap: 24px;
  font: 700 92px/1 var(--display); letter-spacing: -.035em; }
.brand svg { width: 104px; height: 104px; }
footer { left: 88px; right: 88px; top: 1384px; display: flex; justify-content: space-between; }
footer p { font-size: 30px; line-height: 1.38; margin-top: 31.6px; }   /* last baseline sits on the bottom of the QR code */
footer b { font: 700 36px/1.3 var(--display); letter-spacing: -.025em; }
.qr { width: 148px; text-align: center; white-space: nowrap; font: 600 22px/1 var(--display); letter-spacing: -.01em; }
.qr svg { display: block; width: 148px; height: 148px; margin-bottom: 14px; }
.map { left: 0; top: -28px; width: 1056px; height: 1376px; }
.land { fill: #155379; }
.stop { fill: var(--paper); stroke: var(--ink); stroke-width: 4; }
.name { font: 600 30px var(--display); letter-spacing: -.02em; fill: var(--paper); }
.hub { font: 700 60px var(--display); letter-spacing: -.03em; fill: var(--paper); }
"""

BRAND = f'<div class="brand"><svg viewBox="60 30 680 750">{apple()}</svg>NYC Lean</div>'

def page():
    # The code needs a light tile on the dark poster.
    qr = segno.make(LUMA, error="m").svg_inline(border=3, dark="#0d4c73", light="#f7eee1", omitsize=True)
    return f"""<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>NYC Lean flyer</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&display=block" rel="stylesheet">
<style>{TOKENS}{CSS}</style>
<body>
{subway_map()}{BRAND}
<footer>
  <p><b>Weekends</b><br>NYU Warren Weaver Hall<br>lean.nyc</p>
  <div class="qr">{qr}Luma</div>
</footer>
</body></html>"""


def build(tries=3):
    OUT.unlink(missing_ok=True)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        src = pathlib.Path(tmp) / "flyer.html"
        src.write_text(page())
        proc = subprocess.Popen(
            [CHROME, "--headless", "--disable-gpu", f"--user-data-dir={tmp}/profile", "--no-pdf-header-footer",
             "--virtual-time-budget=10000", f"--print-to-pdf={OUT}", src.as_uri()],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            proc.wait(20)
        except subprocess.TimeoutExpired:   # Chrome sometimes lingers after writing
            proc.kill()
            proc.wait()
    if not OUT.exists() and tries > 1:      # it also sometimes exits without writing
        return build(tries - 1)
    if not OUT.exists():
        raise SystemExit(f"Chrome did not write {OUT.name}")
    print(OUT)


if __name__ == "__main__":
    build()
