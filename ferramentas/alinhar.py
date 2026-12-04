"""Acha no mapa do projeto um ponto marcado no mapa do jogo (quadro de vídeo, print ou site).

  python ferramentas/alinhar.py quadro.jpg 0 10 490 630 253 352 6000 3000 7600 4400 conferir.png

Na ordem: imagem, recorte só com o mapa (x0 y0 x1 y1), ponto marcado (x y), região provável no mapa do
projeto (x0 y0 x1 y1) e a imagem de conferência, com o quadro à esquerda e o resultado à direita.
Nota acima de 0,35 costuma estar certa; confira sempre a imagem.
"""
import pathlib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
Image.MAX_IMAGE_PIXELS = None
P = pathlib.Path(__file__).resolve().parent.parent
def linhas(im):
    g = im.convert('L'); return np.clip(np.asarray(g.filter(ImageFilter.GaussianBlur(9)), np.float32) - np.asarray(g, np.float32), 0, 70)
def acha(M, t, reg, escalas, D):
    r = M.crop(reg); m = linhas(r.resize((r.width//D, r.height//D), Image.LANCZOS)); S = (2048, 2048)
    F, F2, melhor = np.fft.rfft2(m, S), np.fft.rfft2(m*m, S), (-1,)
    for s in escalas:
        w, h = int(t.width*s/D), int(t.height*s/D)
        if w < 40 or h < 40 or w >= m.shape[1] or h >= m.shape[0]: continue
        a = linhas(t.resize((w, h), Image.LANCZOS)); a -= a.mean()
        B = np.conj(np.fft.rfft2(np.ones((h, w), np.float32), S)); e = np.fft.irfft2(F2*B, S) - np.fft.irfft2(F*B, S)**2/(w*h)
        n = (np.fft.irfft2(F*np.conj(np.fft.rfft2(a, S)), S)/np.sqrt(np.maximum(e, 1e3)*(a*a).sum()))[:m.shape[0]-h, :m.shape[1]-w]
        k = np.unravel_index(n.argmax(), n.shape)
        if n[k] > melhor[0]: melhor = (float(n[k]), float(s), reg[0] + k[1]*D, reg[1] + k[0]*D)
    return melhor
if __name__ == '__main__':
    v = [float(a) for a in sys.argv[2:12]]; c, (px, py), reg = tuple(map(int, v[:4])), v[4:6], tuple(map(int, v[6:]))
    M = Image.open(P / 'mapa/rdr2-complete-map.jpeg').convert('RGB'); im = Image.open(sys.argv[1]).convert('RGB'); t = im.crop(c)
    b = acha(M, t, reg, np.arange(.4, 4, .05), 2); b = acha(M, t, reg, np.arange(b[1] - .06, b[1] + .06, .01), 1 if max(reg[2]-reg[0], reg[3]-reg[1]) < 2000 else 2)
    x, y = round(b[2] + (px - c[0])*b[1]), round(b[3] + (py - c[1])*b[1]); print(f'pin: [{x}, {y}]  nota {b[0]:.2f}  escala {b[1]:.2f}')
    if len(sys.argv) > 12:
        r = int(150*b[1]); o = Image.new('RGB', (1010, 500))
        o.paste(im.crop((int(px)-150, int(py)-150, int(px)+150, int(py)+150)).resize((500, 500)), (0, 0)); o.paste(M.crop((x-r, y-r, x+r, y+r)).resize((500, 500)), (510, 0))
        ImageDraw.Draw(o).ellipse((753, 243, 767, 257), outline='red', width=3); o.save(sys.argv[12])
