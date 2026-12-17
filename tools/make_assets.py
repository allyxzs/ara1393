#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL only).

Both mirror the real UI: dark premium dashboard, lime neon,
weak-signal network graph hero + curiosity list.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(ROOT, "assets")

BG = (11, 18, 6)
CARD = (24, 36, 14)
EDGE = (77, 124, 15)
LIME = (163, 230, 53)
PALE = (190, 242, 100)
TEXT = (236, 252, 203)
MUTED = (151, 172, 124)
AMBER = (253, 230, 138)

# demo signals: id, curiosity, weak, neighbours (mirrors src/demo.ts)
SIGNALS = [
    ("S4", 69, True, ["S3", "S8"]),
    ("S10", 66, True, ["S6", "S8"]),
    ("S2", 66, True, ["S1", "S3", "S7"]),
    ("S5", 63, False, ["S1", "S6"]),
    ("S8", 63, True, ["S4", "S7", "S10"]),
    ("S3", 60, False, ["S2", "S4", "S9"]),
    ("S6", 59, True, ["S5", "S10"]),
    ("S9", 59, True, ["S3"]),
    ("S1", 57, False, ["S2", "S5"]),
    ("S7", 54, False, ["S2", "S8"]),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if os.path.exists(n):
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def positions(cx, cy, r):
    pos = {}
    for i, (sid, *_rest) in enumerate(SIGNALS):
        a = i / len(SIGNALS) * math.tau - math.pi / 2
        pos[sid] = (cx + math.cos(a) * r, cy + math.sin(a) * r * 0.82)
    return pos


def draw_network(d, cx, cy, r, pulse=0.0, highlight=None):
    pos = positions(cx, cy, r)
    seen = set()
    for sid, _c, _w, nb in SIGNALS:
        for n in nb:
            key = tuple(sorted((sid, n)))
            if key in seen:
                continue
            seen.add(key)
            hot = highlight and highlight in key
            d.line([pos[sid], pos[n]], fill=PALE if hot else EDGE, width=4 if hot else 2)
    for sid, cur, weak, _nb in SIGNALS:
        x, y = pos[sid]
        rad = 16 + cur / 5 + (3 * math.sin(pulse + cur) if weak else 0)
        if sid == highlight:
            d.ellipse([x - rad, y - rad, x + rad, y + rad], fill=LIME)
            fill = (26, 46, 5)
        else:
            d.ellipse([x - rad, y - rad, x + rad, y + rad], fill=(22, 36, 10),
                      outline=AMBER if weak else LIME, width=3)
            fill = TEXT
        d.text((x, y), sid, font=font(17, True), fill=fill, anchor="mm")
    return pos


def rounded(d, box, fill, outline=None, radius=20):
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=2)


def frame(pulse=0.0, highlight="S4", w=1200, h=750):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)
    # header
    rounded(d, [40, 34, 330, 68], (28, 43, 14), EDGE, 17)
    d.text((56, 51), "WEAK-SIGNAL NETWORK · LOCAL", font=font(15, True), fill=PALE, anchor="lm")
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = w - 250 + i * 74
        rounded(d, [x, 34, x + 62, 68], LIME if i == 0 else CARD, EDGE, 17)
        d.text((x + 31, 51), lang, font=font(16, True),
               fill=(26, 46, 5) if i == 0 else PALE, anchor="mm")
    d.text((40, 92), "ARA 1393 · ", font=font(42, True), fill=TEXT)
    tw = d.textlength("ARA 1393 · ", font=font(42, True))
    d.text((40 + tw, 92), "Explorer of Possible Futures", font=font(42, True), fill=LIME)
    d.text((40, 146), "Discover connections and curiosities among signals you supply.",
           font=font(20), fill=MUTED)
    # hero network card
    rounded(d, [40, 196, 740, 706], CARD, (63, 98, 18))
    d.text((66, 220), "Signal network", font=font(21, True), fill=PALE)
    d.text((66, 250), "Click a node — neighbours light up. Amber dashed = weak signal.",
           font=font(16), fill=MUTED)
    draw_network(d, 390, 478, 196, pulse=pulse, highlight=highlight)
    # right column: big numbers + curiosities
    rounded(d, [764, 196, 1160, 706], CARD, (63, 98, 18))
    stats = [("10", "Signals"), ("11", "Connections"), ("6", "Weak signals"), ("61.6", "Avg curiosity")]
    for i, (num, label) in enumerate(stats):
        x = 788 + (i % 2) * 188
        y = 222 + (i // 2) * 118
        rounded(d, [x, y, x + 172, y + 100], (31, 47, 16), (63, 98, 18), 16)
        d.text((x + 18, y + 16), num, font=font(40, True), fill=PALE)
        d.text((x + 18, y + 66), label, font=font(16), fill=MUTED)
    d.text((788, 478), "Curiosities found", font=font(21, True), fill=PALE)
    lines = [
        "S4 Night markets as transit hubs — 69",
        "S10 Intergenerational skill swaps — 66",
        "S2 Battery sharing bridges 3 themes",
        "S8 Repair cafés bridge work + cities",
    ]
    for i, line in enumerate(lines):
        y = 516 + i * 44
        d.rectangle([788, y, 793, y + 32], fill=LIME)
        d.text((806, y + 4), line, font=font(16), fill=TEXT)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    frame().save(os.path.join(ASSETS, "print.png"))
    order = ["S4", "S10", "S2", "S8", "S3", "S6"]
    frames = [frame(pulse=i * 0.9, highlight=order[i % len(order)], w=900, h=563)
              for i in range(12)]
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=420, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
