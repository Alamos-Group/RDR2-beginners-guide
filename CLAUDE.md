# Guia RDR2

Guia pessoal de Red Dead Redemption 2, em português, usado ao lado do jogo num monitor ultrawide. Abre com dois cliques no `index.html`: sem servidor, sem instalação, só HTML, CSS e JavaScript puros.

## Regras que não podem quebrar

- **Nunca mude o `id` de um item em `dados.js`.** As marcações ficam no navegador (`localStorage`, chave `rdr2_guia_v1`) ligadas a esse id.
- Quem marca o progresso é o usuário, dentro do guia. Não marque nada por ele nem altere a pasta `backup/`.
- A pasta fica no Google Drive e é usada em dois computadores. Use caminhos relativos e não edite nos dois ao mesmo tempo.
- Mostre todos os capítulos, como próximos passos. Tesouros aparecem como etapas numeradas, ligadas por setas.
- Não invente posição no mapa nem momento de vídeo. Se for aproximado, marque o pino como aproximado (borda tracejada).
- O visual importa: cards alinhados, mesma altura por linha, espaços iguais, sem vãos em branco.

## Histórico da conversa

O usuário quer que a conversa continue de um computador para o outro. Ela fica em `historico/conversa.md`.

- **No começo de cada sessão,** leia esse arquivo. Se estiver muito longo, leia o fim e pesquise o resto quando precisar.
- **Ao terminar cada pedido,** acrescente no fim, sem apagar nada: data e hora, o que o usuário escreveu e a sua resposta final, no mesmo formato. Prints úteis vão em `historico/prints/`.
- Não registre senhas, chaves nem dados pessoais.

## GitHub

O usuário pediu que toda modificação suba para o repositório privado `Alamos-Group/RDR2-beginners-guide`, com a conta pessoal dele, nunca com a do trabalho.

- **Depois de registrar o histórico,** envie: `python ferramentas/enviar.py "O que mudou"`. Use só esse script: ele mantém o repositório fora do Google Drive e o login separado.
- Se ele pedir login, passe ao usuário o comando `--entrar`. Quem entra na conta é ele.
- Se ele disser que o Drive está atrasado, espere a sincronização. Não force o envio.
- O livro oficial (PDF e `guia-paginas/`) e as pastas `backup/` e `historico/` não vão para o GitHub; ficam só no Google Drive. O usuário pensa em compartilhar a ferramenta, então nada pessoal deve subir. O repositório continua privado.

## Arquivos

- `index.html`: tela e lógica.
- `dados.js`: itens, pinos, vídeos, sites. Os campos estão explicados no topo do arquivo.
- `imagens.js`: foto de cada item, legendas e imagens abertas direto do Bloxodes (`web`, com correção em `brilho`).
- `imagens/` e `imagens/mini/`: recortes do guia oficial. `guia-paginas/`: páginas do guia. `mapa/`: mapa de 8192 x 5663 px.
- `METODOS.md` e `ferramentas/`: métodos e scripts de apoio.
- `DEPENDENCIAS.md` e `instalar-dependencias.bat`: o que precisa estar instalado e o instalador. Biblioteca nova do Python entra em `ferramentas/requirements.txt` e na lista.
- `e-book-guia-EN/guide_RDR2.pdf`: guia oficial em inglês (470 MB, sem texto selecionável).

## Fontes

- Cada página do PDF tem duas páginas do livro: página do PDF = parte inteira de (página do livro / 2) + 1.
- As páginas 241 a 279 do livro são um atlas com pontos numerados. É a fonte das posições; o ponto vermelho é o local exato.
- Para transformar um ponto do atlas em pino, use `ferramentas/atlas.py`.
- O guia é de 2018 e não tem o que veio depois (Olho de Gato, Dente de Tubarão, Landmarks of Riches).
- Os vídeos do YouTube têm transcrição com minutos. Use os nomes do guia, porque a legenda automática erra nomes.
- Vídeo ou site novo: compare com os itens que já existem e junte, sem duplicar.

## Pendências

- O livro em português chegou (07/12/2026) e as páginas são idênticas às do PDF: a diferença de páginas é 0. Os nomes de missão agora são os do jogo em português (fonte: wiki reddead.fandom.com/pt-br, página "Missões em Redemption II"). Faltam dois, que o usuário pode conferir no livro: "A Fine Night for It" (p. 191) e "Willard's Rest" (p. 181).
- A joalheria de Rhodes não tem pino, e alguns pinos são aproximados. Corrigir com prints do jogo.

## Como trabalhar

Antes de mudar qualquer coisa, leia `METODOS.md`: ele diz como achar posições, ler vídeos, pôr imagens, manter o layout e testar. Toda mudança termina com `python ferramentas/teste.py` dando `TUDO CERTO`.
