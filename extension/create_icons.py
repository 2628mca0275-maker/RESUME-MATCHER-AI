"""
Generate crisp minimal icon16.png, icon48.png, icon128.png for the Chrome extension.
Matches the website Navbar mark: #0a0d14 rounded square, white document glyph, #2563eb accent.
Uses only Python standard library — no pip installs needed.
"""
import os
import struct
import zlib

OUT = os.path.join(os.path.dirname(__file__), "icons")
os.makedirs(OUT, exist_ok=True)


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else (hi if v > hi else v)


def rounded_rect_sdf(x, y, cx, cy, hw, hh, r):
    dx = abs(x - cx) - (hw - r)
    dy = abs(y - cy) - (hh - r)
    ox = max(dx, 0.0)
    oy = max(dy, 0.0)
    return (ox * ox + oy * oy) ** 0.5 + min(max(dx, dy), 0.0) - r


def blend(dst, src, alpha):
    a = clamp(alpha)
    return (
        dst[0] * (1 - a) + src[0] * a,
        dst[1] * (1 - a) + src[1] * a,
        dst[2] * (1 - a) + src[2] * a,
    )


def make_png(size):
    """Render an anti-aliased RGBA PNG icon using 4x4 supersampling."""
    INK = (10, 13, 20)
    WHITE = (255, 255, 255)
    BLUE = (37, 99, 235)
    SUBTLE = (226, 232, 240)

    samples = 4
    rows = []

    for y in range(size):
        row = bytearray()
        for x in range(size):
            r_acc = g_acc = b_acc = a_acc = 0.0
            for sy in range(samples):
                for sx in range(samples):
                    px = (x + (sx + 0.5) / samples) / size
                    py = (y + (sy + 0.5) / samples) / size

                    bg_d = rounded_rect_sdf(px, py, 0.5, 0.5, 0.46, 0.46, 0.20)
                    if bg_d > 0.0:
                        continue

                    col = INK

                    # White document card centered inside badge
                    doc_d = rounded_rect_sdf(px, py, 0.5, 0.5, 0.24, 0.29, 0.05)
                    if doc_d <= 0.0:
                        col = WHITE

                        # Top-left accent bar inside document (electric blue)
                        if rounded_rect_sdf(px, py, 0.44, 0.36, 0.10, 0.025, 0.012) <= 0.0:
                            col = BLUE
                        # Clean body lines inside document
                        elif rounded_rect_sdf(px, py, 0.49, 0.47, 0.15, 0.021, 0.01) <= 0.0:
                            col = SUBTLE
                        elif rounded_rect_sdf(px, py, 0.49, 0.56, 0.15, 0.021, 0.01) <= 0.0:
                            col = SUBTLE
                        elif rounded_rect_sdf(px, py, 0.45, 0.65, 0.11, 0.021, 0.01) <= 0.0:
                            col = SUBTLE

                    # Subtle electric-blue indicator dot in top-right corner
                    dot_d = ((px - 0.72) ** 2 + (py - 0.28) ** 2) ** 0.5 - 0.075
                    if dot_d <= 0.0:
                        col = BLUE

                    r_acc += col[0]
                    g_acc += col[1]
                    b_acc += col[2]
                    a_acc += 1.0

            n = float(samples * samples)
            if a_acc > 0:
                row.extend([
                    int(round(r_acc / a_acc)),
                    int(round(g_acc / a_acc)),
                    int(round(b_acc / a_acc)),
                    int(round(255.0 * a_acc / n)),
                ])
            else:
                row.extend([0, 0, 0, 0])
        rows.append(bytes(row))

    def chunk(name, data):
        c = name + data
        return struct.pack(">I", len(data)) + c + struct.pack(">I", zlib.crc32(c) & 0xFFFFFFFF)

    raw = b"".join(b"\x00" + r for r in rows)
    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(raw, 9))
    png += chunk(b"IEND", b"")
    return png


for sz in [16, 48, 128]:
    path = os.path.join(OUT, f"icon{sz}.png")
    with open(path, "wb") as f:
        f.write(make_png(sz))
    print(f"[OK] Created {path}")
