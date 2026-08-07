const fs = require('fs');
const path = require('path');

const file = path.join('curriculoclick.html');
let html = fs.readFileSync(file, 'utf8');

// Replace all occurrences of 64,99 with 49,90
html = html.replace(/64,99/g, '49,90');

fs.writeFileSync(file, html, 'utf8');
console.log('Preço atualizado para 49,90 em curriculoclick.html');
