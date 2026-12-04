"""Junta várias páginas do guia em uma folha de miniaturas, para achar um assunto de olho.

  python ferramentas/paginas.py folha.jpg 149 150 151 152        páginas do livro
  python ferramentas/paginas.py folha.jpg 180-191                intervalo
"""
import pathlib, sys
from PIL import Image, ImageDraw, ImageFont
P = pathlib.Path(__file__).resolve().parent.parent; ps = []
for a in sys.argv[2:]: i, f = (a.split('-') + [a])[:2]; ps += range(int(i), int(f) + 1)
C, W, H = min(6, len(ps)), 390, 531; S = Image.new('RGB', (C*W, -(-len(ps)//C)*H)); f = ImageFont.load_default(26)
for i, b in enumerate(ps):
    im = Image.open(P / f'guia-paginas/p{b:03d}.webp').convert('RGB').resize((W, H), Image.LANCZOS); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 56, 32), fill='yellow'); d.text((5, 1), str(b), fill='black', font=f); S.paste(im, (i % C*W, i//C*H))
S.save(sys.argv[1], quality=85); print(sys.argv[1], S.size)
