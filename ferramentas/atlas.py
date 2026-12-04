"""Converte um ponto do atlas do guia em posição de pino no mapa.

  python ferramentas/atlas.py 257 250 1022 [conferir.png]

Página do livro (241 a 275) e x, y na imagem guia-paginas/pNNN.webp (1365 x 1860).
Se houver um ponto vermelho perto, usa o centro dele. A imagem opcional mostra o pino no mapa.
"""
import pathlib, sys
import numpy as np
from PIL import Image, ImageDraw
Image.MAX_IMAGE_PIXELS = None
P = pathlib.Path(__file__).resolve().parent.parent
pag, x, y = int(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3])
for lin, (col0, p0, n) in enumerate([(5, 241, 6), (4, 247, 7), (4, 254, 7), (4, 261, 7), (8, 274, 2)]):
    if p0 <= pag < p0 + n: col = col0 + pag - p0; break
else: sys.exit('Essa página não é um quadro do atlas.')
a = np.asarray(Image.open(P / f'guia-paginas/p{pag:03d}.webp').convert('RGB')).astype(int)
R, x0, y0 = 9, int(x) - 9, int(y) - 9
w = a[y0:y0 + 2*R + 1, x0:x0 + 2*R + 1]; yy, xx = np.nonzero(w[..., 0] - w[..., 1:].max(2) > 45)
exato = len(yy) >= 5
if exato: x, y = x0 + xx.mean(), y0 + yy.mean()
mx = round(3335 + (col - 5)*748 + (x - (197 if pag % 2 == 0 else 123))*.7125); my = round(36 + lin*940 + (y - 115)*.7125)
print(f'pin: [{mx}, {my}]', '(centro do ponto vermelho)' if exato else '(sem ponto vermelho perto: confira)')
if len(sys.argv) > 4:
    c = Image.open(P / 'mapa/rdr2-complete-map.jpeg').convert('RGB').crop((mx - 300, my - 300, mx + 300, my + 300))
    ImageDraw.Draw(c).ellipse((293, 293, 307, 307), fill='red', outline='white', width=2); c.save(sys.argv[4])
