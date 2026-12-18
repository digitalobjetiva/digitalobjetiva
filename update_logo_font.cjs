const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Add Great Vibes font
html = html.replace(
    '<link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap" rel="stylesheet">',
    '<link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&family=Great+Vibes&display=swap" rel="stylesheet">'
);

// Update title to use Great Vibes and increase font size to look like a logo
html = html.replace(
    '<h1 class="title" style="color: #000000; font-weight: bold;">D\'Parfum</h1>',
    '<h1 class="title" style="color: #000000; font-family: \'Great Vibes\', cursive; font-size: 3.5rem; font-weight: 400; margin-bottom: 0.5rem; letter-spacing: 2px;">D\' Parfum</h1>'
);

// Update footer to D'Parfum
html = html.replace(/&copy; 2026 DParfum\. Todos os direitos reservados\./, '&copy; 2026 D\'Parfum. Todos os direitos reservados.');

fs.writeFileSync(file, html, 'utf8');
console.log('Font updated to Great Vibes and Footer fixed.');
