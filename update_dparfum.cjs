const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Update Title Text
html = html.replace(
    '<h1 class="profile-name">Digital <span style="color: var(--first-color); font-weight: 700;">Objetiva</span></h1>',
    '<h1 class="profile-name">DParfum</h1>'
);
// Update document title and OG tags
html = html.replace(/Links \| Digital Objetiva/g, 'Links | DParfum');
html = html.replace(/Especialistas em Suporte de TI, Otimização de Sistemas e Soluções Digitais para Empresas e Autônomos\./g, 'DParfum - Encontre as melhores fragrâncias.');

// Update Social Links
html = html.replace(
    /<a href="[^"]*" class="social-icon social-facebook"/,
    '<a href="https://www.facebook.com/dparfy/" class="social-icon social-facebook"'
);
html = html.replace(
    /<a href="[^"]*" class="social-icon social-instagram"/,
    '<a href="https://www.instagram.com/dparfy/" class="social-icon social-instagram"'
);
html = html.replace(
    /<a href="[^"]*" class="social-icon social-whatsapp"/,
    '<a href="https://wa.me/5521993533808" class="social-icon social-whatsapp"'
);

// Remove Youtube
html = html.replace(/<a href="[^"]*" class="social-icon social-youtube".*?<\/a>/, '');

// Update Buttons
const newButtonsHTML = `
            <a href="#" class="pill-btn" target="_blank" rel="noopener noreferrer">
                <div class="pill-icon"><i class="fa-solid fa-globe"></i></div>
                <div class="pill-text">
                    <span class="pill-title">Acessar o Site</span>
                    <span class="pill-subtitle">Visite nossa página oficial</span>
                </div>
            </a>
            
            <a href="#" class="pill-btn" target="_blank" rel="noopener noreferrer">
                <div class="pill-icon"><i class="fa-solid fa-book-open"></i></div>
                <div class="pill-text">
                    <span class="pill-title">Catálogo</span>
                    <span class="pill-subtitle">Veja nossos produtos</span>
                </div>
            </a>

            <a href="#" class="pill-btn" target="_blank" rel="noopener noreferrer">
                <div class="pill-icon"><i class="fa-solid fa-tag"></i></div>
                <div class="pill-text">
                    <span class="pill-title">Preços</span>
                    <span class="pill-subtitle">Confira nossos valores</span>
                </div>
            </a>`;

const linksRegex = /<a href="[^"]*" class="pill-btn"[\s\S]*?<\/a>\s*<a href="[^"]*" class="pill-btn"[\s\S]*?<\/a>\s*<a href="[^"]*" class="pill-btn"[\s\S]*?<\/a>/;
html = html.replace(linksRegex, newButtonsHTML);

fs.writeFileSync(file, html, 'utf8');
console.log('DParfum details updated.');
