const fs = require('fs');
const path = require('path');

const file = path.join('link-bio', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// 1. Replace the Google Fonts link
const oldFonts = `<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">`;
const newFonts = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;800&display=swap" rel="stylesheet">`;
html = html.replace(oldFonts, newFonts);

// 2. Update CSS font-family rules
html = html.replace(/font-family:\s*'Poppins',\s*sans-serif;/g, `font-family: 'Inter', sans-serif;`);
html = html.replace(/font-family:\s*'Montserrat',\s*sans-serif;/g, `font-family: 'Outfit', sans-serif;`);

// 3. Highlight relevant words in the description
const oldDesc = `<p class="description">
            Especialistas em Suporte de TI, Otimização de Sistemas e Soluções Digitais para Empresas e Autônomos.
        </p>`;
const newDesc = `<p class="description">
            Especialistas em <b style="color: var(--first-color);">Suporte de TI</b>, <b style="color: var(--first-color);">Otimização de Sistemas</b> e <b style="color: var(--first-color);">Soluções Digitais</b> para Empresas e Autônomos.
        </p>`;
html = html.replace(oldDesc, newDesc);

fs.writeFileSync(file, html, 'utf8');
console.log('Fonts and highlights updated.');
