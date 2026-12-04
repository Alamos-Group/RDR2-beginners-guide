"""Testa o guia sem tocar nas marcações reais (usa uma cópia temporária).

  python ferramentas/teste.py                                  confere dados e layout em 4 larguras
  python ferramentas/teste.py --print marcos saida.png         tira um print com o item no topo
  python ferramentas/teste.py --print marcos saida.png 2560 noturno
"""
import json, pathlib, re, subprocess, sys, tempfile
P = pathlib.Path(__file__).resolve().parent.parent
IDS = P / 'ferramentas' / 'ids.txt'
NAV = next((n for n in map(pathlib.Path, [
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files\Google\Chrome\Application\chrome.exe']) if n.exists()), None) or sys.exit('Não achei o Edge nem o Chrome.')
MARCAS = ['limpany', 'jack1', 'marcos1', 'urso']          # marcações simuladas, têm de continuar marcadas

MEDE = r'''
const D=RDR2,E=[],ids=[],R={largura:innerWidth},q=(s,e=document)=>[...e.querySelectorAll(s)],b=e=>e.getBoundingClientRect();
const ve=i=>{if(ids.includes(i.id))E.push('id repetido: '+i.id);ids.push(i.id);
  if(i.pin&&!D.categorias[i.pin[2]])E.push('categoria do pino: '+i.id);
  (i.v||[]).forEach(x=>D.videos[x[0]]||E.push('vídeo: '+i.id));(i.r||[]).forEach(x=>D.sites[x]||E.push('site: '+i.id));
  (D.fotos[i.id]||[]).forEach(k=>D.legendas[k]||E.push('foto sem legenda: '+i.id+' '+k));(i.sub||[]).forEach(ve)};
D.secoes.forEach(s=>s.itens.forEach(ve));
Object.keys(D.fotos).forEach(k=>ids.includes(k)||E.push('foto de item que não existe: '+k));
MARCAS.forEach(i=>document.querySelector('#c-'+i)?.checked||E.push('marcação perdida: '+i));
q('.grid').forEach(g=>{const L=[];[...g.children].forEach(c=>{const r=b(c),l=L.find(x=>Math.abs(x[0].top-r.top)<2);l?l.push(r):L.push([r]);if(c.scrollWidth>c.clientWidth+1)E.push('card cortado: '+c.id)});
  L.forEach((l,k)=>{if(l.some(r=>Math.abs(r.height-l[0].height)>1))E.push('alturas diferentes na linha');if(Math.abs(l.at(-1).right-b(g).right)>1)E.push('linha não vai até a borda');
    l.forEach((r,j)=>{if(j&&Math.abs(r.left-l[j-1].right-12)>1)E.push('espaço lateral errado')});if(k&&Math.abs(l[0].top-L[k-1][0].bottom-12)>1)E.push('espaço vertical errado')})});
R.etapasPorLinha=q('.seq').map(g=>{const d=q(':scope>div',g),m={};d.forEach(e=>{const y=Math.round(b(e).top);m[y]=(m[y]||0)+1});
  const s=(g.querySelector(':scope>svg path')?.getAttribute('d')||'').match(/l(9|8) 8l/g)||[];if(s.length!==d.length-1-(g.dataset.livre?d.length-2:0))E.push('seta faltando: '+g.parentNode.id);return Object.values(m).join('+')}).join(' ');
const im=q('.th img');R.miniaturas=im.length;R.semCarregar=im.filter(i=>!i.naturalWidth).length;R.ids=ids;R.erros=[...new Set(E)];
const pre=document.createElement('pre');pre.textContent='RESULTADO'+JSON.stringify(R)+'FIM';document.body.append(pre);
'''

def pagina(tmp, js, espera):
    s = (P / 'index.html').read_text('utf-8')
    prog = json.dumps({'ok': {m: True for m in MARCAS}, 'fechado': {}, 'filtro': 'todos', 'dark': False, 'cats': {}, 'notas': '', 'livro': 0})
    s = s.replace('<head>', f'<head><base href="{P.as_uri()}/">', 1).replace('loading="lazy" ', '')
    s = s.replace('<script src="dados.js">', f"<script>localStorage.setItem('rdr2_guia_v1',{json.dumps(prog)})</script><script src=\"dados.js\">", 1)
    f = pathlib.Path(tmp) / 't.html'
    f.write_text(s.replace('</body>', f'<script>const MARCAS={json.dumps(MARCAS)};window.addEventListener("load",()=>setTimeout(()=>{{{js}}},{espera}))</script></body>'), 'utf-8')
    return f.as_uri()

def roda(tmp, url, larg, alt, *extra):
    return subprocess.run([str(NAV), '--headless=new', '--disable-gpu', '--no-first-run', '--allow-file-access-from-files', f'--user-data-dir={tmp}/perfil',
        f'--window-size={larg},{alt}', '--virtual-time-budget=15000', *extra, url], capture_output=True, timeout=120).stdout.decode('utf-8', 'replace')

with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    if sys.argv[1:2] == ['--print']:
        item, saida = sys.argv[2:4]; larg = next((a for a in sys.argv[4:] if a.isdigit()), '3440')
        js = ("document.querySelector('#tema').click();" if 'noturno' in sys.argv else '') + f"document.querySelector('#i-{item}').scrollIntoView()"
        saida = pathlib.Path(saida).resolve(); roda(tmp, pagina(tmp, js, 300), larg, 1100, f'--screenshot={saida}')
        print(saida if saida.exists() else 'Não consegui tirar o print.'); sys.exit()
    url, ok = pagina(tmp, MEDE, 4000), True
    for larg in (1366, 1920, 2560, 3440):
        m = re.search(r'RESULTADO(\{.*\})FIM</pre>', roda(tmp, url, larg, 1300, '--dump-dom'))
        if not m: print(larg, 'ERRO: a página não abriu direito'); ok = False; continue
        r = json.loads(m[1].replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>')); ids = r.pop('ids')
        antigos = IDS.read_text('utf-8').split() if IDS.exists() else []
        r['erros'] += [f'id sumiu (a marcação do usuário se perde): {i}' for i in antigos if i not in ids]
        ok &= not r['erros']; print(json.dumps(r, ensure_ascii=False))
    if ok: IDS.write_text('\n'.join(ids) + '\n', 'utf-8')
    print('TUDO CERTO' if ok else 'HÁ PROBLEMAS'); sys.exit(not ok)
