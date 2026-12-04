"""Recorta uma imagem do guia oficial e cria a versão grande e a miniatura.

  python ferramentas/recorte.py 46 100 900 700 1300 nome-da-imagem          foto de lugar ou missão
  python ferramentas/recorte.py 151 290 1240 450 1390 a-nome --icone        desenho pequeno (nome com letra e hífen)

Página do livro e caixa x0 y0 x1 y1 na imagem guia-paginas/pNNN.webp. Depois, ligue o nome ao item em imagens.js
(fotos e legendas). Para usar um print do jogo, troque a página pelo caminho do arquivo.
"""
import pathlib, sys
from PIL import Image, ImageOps
P = pathlib.Path(__file__).resolve().parent.parent
icone = '--icone' in sys.argv; a = [v for v in sys.argv[1:] if v != '--icone']
src = P / f'guia-paginas/p{int(a[0]):03d}.webp' if a[0].isdigit() else pathlib.Path(a[0])
im = Image.open(src).convert('RGB').crop(tuple(map(int, a[1:5]))); g, m = P / f'imagens/{a[5]}.webp', P / f'imagens/mini/{a[5]}.webp'
if g.exists(): sys.exit(f'Já existe {g.name}. Escolha outro nome.')
if icone:
    im = im.resize((im.width*3, im.height*3), Image.LANCZOS); c = ImageOps.contain(im, (186, 138), Image.LANCZOS)
    t = Image.new('RGB', (192, 144), (30, 30, 30)); t.paste(c, ((192 - c.width)//2, (144 - c.height)//2))
else: t = ImageOps.fit(im, (192, 144), Image.LANCZOS)
im.save(g, quality=86, method=5); t.save(m, quality=82, method=5); print(g, im.size)
