const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Remove dark mode
html = html.replace('<body class="dark-mode">', '<body style="background-color: #ffffff;">');

// Hide header background to make it all white
html = html.replace('<div class="header-bg">', '<div class="header-bg" style="display: none;">');

// Make D'Parfum text black
html = html.replace(
    '<h1 class="title" style="color: var(--first-color); font-weight: bold;">D\'Parfum</h1>',
    '<h1 class="title" style="color: #000000; font-weight: bold;">D\'Parfum</h1>'
);

// We need to replace the entire <div class="links-wrapper"> with the new buttons.
const startMarker = '<div class="links-wrapper">';
const endMarker = '</div> <!-- End of links-wrapper -->';

const before = html.substring(0, html.indexOf(startMarker) + startMarker.length);
const after = html.substring(html.indexOf(endMarker));

const newButtons = `
            <a href="https://www.dparfum.shop" target="_blank" rel="noopener noreferrer" class="pill-btn highlight" style="background-color: var(--first-color);">
                <div class="btn-left">
                    <i class="fa-solid fa-globe"></i>
                    Acessar o Site Oficial
                </div>
            </a>

            <a href="https://www.dparfum.shop/catalogo" target="_blank" rel="noopener noreferrer" class="pill-btn highlight" style="background-color: var(--first-color);">
                <div class="btn-left">
                    <i class="fa-solid fa-book-open"></i>
                    Ver Catálogo
                </div>
            </a>

            <a href="https://www.dparfum.shop/referencia2026" target="_blank" rel="noopener noreferrer" class="pill-btn highlight" style="background-color: var(--first-color);">
                <div class="btn-left">
                    <i class="fa-solid fa-tag"></i>
                    Ver Preços
                </div>
            </a>
        `;

html = before + newButtons + after;

// Also update the footer text
html = html.replace(/2026 Digital Objetiva/g, '2026 DParfum');

// Make sure description text is dark enough on white background
html = html.replace('<p class="description">', '<p class="description" style="color: #333333;">');

fs.writeFileSync(file, html, 'utf8');
console.log('White theme and links applied.');
