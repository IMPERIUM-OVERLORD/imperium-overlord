# Testes headless do IMPERIUM (20/12/2026)
Servidor: `python3 -m http.server 8091 --bind 127.0.0.1` na raiz do projeto (não usar file://).
Python com Playwright (o do sistema está quebrado): `python3 -m venv /tmp/venv-pw && /tmp/venv-pw/bin/pip install playwright`.
O navegador usado é o Chromium já baixado em ~/.cache/ms-playwright/chromium-1255 (executable_path nos scripts).
- `bateria.py <fase> exemplo,vazio` → 11 abas × claro/escuro × com exemplos/vazio; prints e relatorio.json em testes/prints/<fase>/
- `fluxos.py` → 47 fluxos (VAI/NÃO VAI, proposta, piso, cotação, documentos, contratos→faturas, Regras no teclado, backup,
  importar válido/inválido, começar do zero, tema, mapa sem recarga, sync entre 2 janelas com foco preservado,
  Prospecção, prefers-reduced-motion, links PNCP só com www). Esperado: RESULTADO 47/47 OK.
- `search.py` → aba Search com PNCP simulado (18 checagens); `search.py vivo` → PNCP de verdade (8), inclusive baixar e ler o PDF. Esperado do fluxos.py desde 23/12: 55/55.
