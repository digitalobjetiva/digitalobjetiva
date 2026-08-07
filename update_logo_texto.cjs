const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Replace the text title with the image title
html = html.replace(
    /<h1 class="title"[^>]*>D' Parfum<\/h1>/,
    '<img src="img/logo-texto.png" alt="D\'Parfum" class="title-logo" style="max-width: 280px; height: auto; margin-bottom: 1rem; display: block; margin-left: auto; margin-right: auto;">'
);

fs.writeFileSync(file, html, 'utf8');
console.log('Logo texto substituted the H1 title.');
