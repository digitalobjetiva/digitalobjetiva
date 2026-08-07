const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Update OG and Twitter URLs to dparfum.web.app
html = html.replace(/https:\/\/clicaevem\.web\.app\//g, 'https://dparfum.web.app/');

// Update OG Image to use the DParfum logo.jpg
html = html.replace(/https:\/\/dparfum\.web\.app\/img\/og-image-square\.jpg/g, 'https://dparfum.web.app/img/logo.jpg');

fs.writeFileSync(file, html, 'utf8');
console.log('Open Graph metadata fixed for DParfum.');
