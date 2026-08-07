const fs = require('fs');
const path = require('path');

const file = path.join('link-bio', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// The regex matches the top-nav div block
const topNavRegex = /<div class="top-nav">[\s\S]*?<\/div>/;
html = html.replace(topNavRegex, '');

fs.writeFileSync(file, html, 'utf8');
console.log('Removed top-nav');
