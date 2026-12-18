const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Ensure button text is white for contrast against dark green
html = html.replace(/style="background-color: var\(--first-color\);"/g, 'style="background-color: var(--first-color); color: #ffffff;"');

fs.writeFileSync(file, html, 'utf8');
console.log('Button text color fixed.');
