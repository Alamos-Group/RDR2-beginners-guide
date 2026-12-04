"""Envia o projeto para o GitHub, com a conta pessoal do usuário.

  python ferramentas/enviar.py --entrar              uma vez em cada PC: abre o navegador para entrar na conta
  python ferramentas/enviar.py "O que mudou"         envia as mudanças
  python ferramentas/enviar.py --ver                 mostra o que seria enviado, sem enviar

A pasta do projeto fica no Google Drive, que pode estragar um repositório Git. Por isso o repositório fica fora
dela, em %LOCALAPPDATA%\\guia-rdr2, um em cada PC. O login também é separado do login de trabalho.
"""
import json, os, pathlib, subprocess, sys, urllib.request
P = pathlib.Path(__file__).resolve().parent.parent
GD = pathlib.Path(os.environ.get('GUIA_GIT') or pathlib.Path(os.environ['LOCALAPPDATA']) / 'guia-rdr2' / 'git')
REMOTO = os.environ.get('GUIA_REMOTO') or 'https://github.com/Alamos-Group/RDR2-beginners-guide.git'
AMB = dict(os.environ, GCM_NAMESPACE='guia-rdr2')      # separa este login dos outros logins do GitHub no PC
MARCA = P / 'ferramentas' / 'ultimo-envio.txt'
LIMITE = 95 * 2**20                                    # o GitHub recusa arquivos de 100 MB

def roda(*a, ok=True):
    r = subprocess.run(a, cwd=P, env=AMB, capture_output=True); s = r.stdout.decode('utf-8', 'replace').strip()
    if ok and r.returncode: sys.exit(f"Erro em: {' '.join(map(str, a[:1] + a[3:]))}\n{s}\n{r.stderr.decode('utf-8', 'replace').strip()}")
    return s if r.returncode == 0 else None
def git(*a, ok=True): return roda('git', f'--git-dir={GD}', f'--work-tree={P}', *a, ok=ok)

if sys.argv[1:] == ['--entrar']:
    sys.exit(subprocess.run(['git', 'credential-manager', 'github', 'login', '--browser'], env=AMB).returncode)
if len(sys.argv) != 2: sys.exit(__doc__)
ver, msg = sys.argv[1] == '--ver', sys.argv[1]

if not (GD / 'HEAD').exists():
    GD.parent.mkdir(parents=True, exist_ok=True); git('init', '-q', '-b', 'main')
    for k, v in (('core.autocrlf', 'false'), ('core.quotepath', 'false'), ('core.filemode', 'false')): git('config', k, v)
    git('remote', 'add', 'origin', REMOTO)
if not git('config', '--local', 'user.email', ok=False) and not ver:
    conta = (roda('git', 'credential-manager', 'github', 'list', ok=False) or '').split()
    if not conta: sys.exit('Falta entrar na conta pessoal do GitHub: python ferramentas/enviar.py --entrar')
    d = json.load(urllib.request.urlopen(f'https://api.github.com/users/{conta[0]}', timeout=30))
    git('config', 'user.name', d['login']); git('config', 'user.email', f"{d['id']}+{d['login']}@users.noreply.github.com")

if not ver or git('config', '--local', 'user.email', ok=False):
    git('fetch', '-q', 'origin')
    if git('rev-parse', '-q', '--verify', 'origin/main', ok=False):
        # O outro PC pode ter enviado algo que o Drive ainda não trouxe. Cada envio deixa sua marca nesta pasta, pelo Drive.
        if MARCA.exists() and MARCA.read_text('utf-8').strip() != git('rev-parse', 'origin/main'):
            sys.exit('O GitHub tem uma versão que ainda não chegou nesta pasta. Espere o Google Drive sincronizar e tente de novo.\n'
                     'Se alguém mudou um arquivo direto no site do GitHub, traga essa mudança para cá antes.')
        git('reset', '-q', 'origin/main')               # parte da última versão enviada, sem mexer nos arquivos
git('add', '-A')
fora = git('ls-files', '-ci', '--exclude-standard').splitlines()      # entrou no .gitignore depois de já ter subido
if fora: git('rm', '-q', '--cached', '--', *fora)
mud = git('diff', '--cached', '--name-status', '--no-renames')
if not mud: print('Nada novo para enviar.'); sys.exit()
novos = [l.split('\t', 1)[1] for l in mud.splitlines() if l[0] != 'D']; some = [l.split('\t', 1)[1] for l in mud.splitlines() if l[0] == 'D' and l.split('\t', 1)[1] not in fora]
grandes = [f for f in novos if (P / f).stat().st_size > LIMITE]
if grandes: sys.exit('Grande demais para o GitHub. Ponha no .gitignore: ' + ', '.join(grandes))
if ver:
    print(f'{len(novos)} arquivos, {sum((P / f).stat().st_size for f in novos) / 2**20:.1f} MB'); print(mud); sys.exit()
if len(some) > 5: sys.exit(f'{len(some)} arquivos sumiram da pasta. Confira se o Google Drive terminou de sincronizar antes de enviar:\n' + '\n'.join(some[:20]))
git('commit', '-q', '-m', msg); git('push', '-q', 'origin', 'HEAD:main')
MARCA.write_text(git('rev-parse', 'HEAD') + '\n', 'utf-8')
print(f"Enviado: {git('log', '-1', '--format=%h %an')}, {len(mud.splitlines())} arquivos.")
