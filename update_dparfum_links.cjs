const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

const newButtonsHTML = `
            <a href="https://www.dparfum.shop" class="pill-btn" target="_blank" rel="noopener noreferrer">
                <div class="pill-icon"><i class="fa-solid fa-globe"></i></div>
                <div class="pill-text">
                    <span class="pill-title">Acessar o Site</span>
                    <span class="pill-subtitle">Visite nossa página oficial</span>
                </div>
            </a>
            
            <a href="https://www.dparfum.shop/catalogo" class="pill-btn" target="_blank" rel="noopener noreferrer">
                <div class="pill-icon"><i class="fa-solid fa-book-open"></i></div>
                <div class="pill-text">
                    <span class="pill-title">Catálogo</span>
                    <span class="pill-subtitle">Veja nossos produtos</span>
                </div>
            </a>

            <a href="https://www.dparfum.shop/referencia2026" class="pill-btn" target="_blank" rel="noopener noreferrer">
                <div class="pill-icon"><i class="fa-solid fa-tag"></i></div>
                <div class="pill-text">
                    <span class="pill-title">Preços</span>
                    <span class="pill-subtitle">Confira nossos valores</span>
                </div>
            </a>`;

const linksRegex = /<a href="#" class="pill-btn"[\s\S]*?<\/a>\s*<a href="#" class="pill-btn"[\s\S]*?<\/a>\s*<a href="#" class="pill-btn"[\s\S]*?<\/a>/;
html = html.replace(linksRegex, newButtonsHTML);

fs.writeFileSync(file, html, 'utf8');
console.log('DParfum links updated.');
