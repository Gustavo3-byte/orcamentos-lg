# Modelos 3D dos itens

Fonte das imagens em `img/*.webp`, montadas com three.js 0.160 e renderizadas no Chromium headless.

1. `npm i three@0.160.0` nesta pasta
2. `node go.js` (precisa do Playwright) → gera `out/*.png` em 1440x840
3. Recortar, ajustar para 720x420 e salvar como WebP (qualidade 88) em `img/`

Variações: sofaN, retratilN (2 a 6 lugares), cantoN (3 a 6), colchao-* e cama-* (solteiro, casal, queen, king).
Colchões e camas ficam na mesma escala (referência: king). O app escolhe a imagem pelo nome do serviço (função artKey no index.html).
