ROUTH STORE — Landing page

Arquivos: index.html, style.css, script.js, assets/ (logo.png, favicon.png)

PERSONALIZAÇÃO
1. WhatsApp: troque o número 5500000000000 UMA ÚNICA VEZ, em <body data-wa="..."> no index.html (DDI + DDD + número). Todos os botões usam esse valor.
2. Troque contato@routhstore.com.br pelo e-mail real (rodapé).
3. Troque as imagens do Unsplash (hero, categorias, editorial e produtos) por fotos reais da loja.
4. Links de Instagram/TikTok no rodapé estão como "#".
5. A newsletter só valida o e-mail na tela; para guardar os e-mails, conecte a Mailchimp, Formspree ou similar.
6. Preços e nomes ficam em cada <article class="card"> do index.html.

PÁGINA DE PRODUTO
- Os dados das peças ficam em products.js (nome, preço, categoria, etiqueta, foto, descrição, tamanhos). Para trocar fotos ou textos, edite esse arquivo.
- Ao adicionar uma peça nova: crie a linha em products.js e um <article class="card"> no index.html com link para produto.html?p=SLUG.
- O número do WhatsApp também deve ser trocado em produto.html (data-wa no <body>).
