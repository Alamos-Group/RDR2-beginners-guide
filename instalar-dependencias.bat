@echo off
chcp 65001 >nul
title Guia RDR2 - instalar dependências
cd /d "%~dp0"
set PYTHONUTF8=1
set "PY="

echo.
echo  Guia RDR2: instalando o que as ferramentas do Claude precisam.
echo  Para só usar o guia, basta abrir o index.html.
echo.

echo [1/4] Python
call :acha
if not defined PY (
  echo       Não encontrei. Instalando pelo Windows...
  call winget install --exact --id Python.Python.3.13 --source winget --scope user
  call :acha
)
if not defined PY (
  echo.
  echo  Não consegui instalar o Python. Baixe em https://www.python.org/downloads/
  echo  e depois abra este arquivo de novo.
  goto fim
)
echo       OK

echo [2/4] Git, para enviar ao GitHub
where git >nul 2>&1 || if not exist "%ProgramFiles%\Git\cmd\git.exe" call winget install --exact --id Git.Git --source winget
echo       OK

echo [3/4] Bibliotecas de imagem
%PY% -m pip install --quiet --disable-pip-version-check -r ferramentas\requirements.txt
if errorlevel 1 (
  echo.
  echo  As bibliotecas não foram instaladas. Confira a internet e abra este arquivo de novo.
  goto fim
)
echo       OK

echo [4/4] Testando o guia, leva cerca de um minuto
%PY% ferramentas\teste.py >"%TEMP%\guia-rdr2-teste.txt" 2>&1
if errorlevel 1 (
  echo.
  echo  As dependências estão instaladas, mas o teste do guia achou um problema.
  echo  Veja se o Google Drive terminou de sincronizar. Se continuar, mostre isto ao Claude:
  echo.
  type "%TEMP%\guia-rdr2-teste.txt"
  goto fim
)
echo       OK
echo.
echo  Tudo pronto.

:fim
echo.
pause
exit /b

:acha
py -3 -c "import sys" >nul 2>&1 && set "PY=py -3" && exit /b
python -c "import sys" >nul 2>&1 && set "PY=python" && exit /b
for /d %%d in ("%LocalAppData%\Programs\Python\Python3*") do if exist "%%d\python.exe" set PY="%%d\python.exe"
exit /b
