const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// 1. Make the neon ring thicker
html = html.replace(/inset: -4px;/g, 'inset: -8px;');
// For a thicker neon, I can also make the conic gradient more visible
html = html.replace(
    /background: conic-gradient\(from 0deg, transparent 0%, transparent 60%, var\(--first-color\) 100%\);/g,
    'background: conic-gradient(from 0deg, transparent 0%, transparent 40%, var(--first-color) 100%);'
);

// 2. Add WhatsApp button
const catalogBtnIndex = html.indexOf('<a href="https://www.dparfum.shop/catalogo"');
const newBtn = `
            <a href="https://wa.me/5521993543808" target="_blank" rel="noopener noreferrer" class="pill-btn highlight" style="background-color: #25D366; color: #ffffff;">
                <div class="btn-left">
                    <i class="fa-brands fa-whatsapp"></i>
                    Falar no WhatsApp
                </div>
            </a>
`;
html = html.substring(0, catalogBtnIndex) + newBtn + html.substring(catalogBtnIndex);

fs.writeFileSync(file, html, 'utf8');
console.log('Thicker neon and WhatsApp button added.');
