# Dependências

Para instalar tudo em um PC novo, dê dois cliques em `instalar-dependencias.bat`. Pode rodar de novo quando quiser: ele só instala o que falta.

## Para usar o guia

| O que | Para quê |
|---|---|
| Navegador (Edge ou Chrome) | Abrir o `index.html`. O Edge já vem no Windows. |
| Google Drive para computador | Trazer a pasta do projeto para o PC. |
| Internet | Só para os vídeos, os sites e as imagens do Bloxodes. O resto funciona sem. |

## Para o Claude mexer no guia

| O que | Para quê | O instalador cuida? |
|---|---|---|
| Aplicativo do Claude | Abrir o projeto na aba Code | Não: [claude.com/download](https://claude.com/download) |
| Python 3 | Rodar os scripts de `ferramentas/` | Sim |
| Pillow 10.1 ou mais novo e NumPy | Recortar imagens e calcular posições | Sim |
| Git para Windows | Enviar o projeto ao GitHub | Sim |
| Edge ou Chrome | Testar o guia | Já vem no Windows |
| Extensão Claude no Chrome (opcional) | Ler transcrições de vídeos e sites | Não |

As bibliotecas do Python ficam em `ferramentas/requirements.txt`. Se uma ferramenta nova precisar de outra, acrescente lá e aqui.
