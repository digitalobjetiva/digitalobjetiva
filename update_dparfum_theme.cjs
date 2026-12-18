const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// 1. Remove padding from .profile-container to make the border stick to the image
html = html.replace(/padding: 12px;\s*\/\* Dar respiro para a logo dentro do círculo branco \*\//, 'padding: 0; overflow: hidden;');

// 2. Change theme colors to match D'Parfum identity (#174c2f is the main brand color)
// For the neon to be visible on dark backgrounds, we might want a slightly brighter green like #206b42 or use the exact #174c2f.
// Let's use a nice vibrant emerald/gold mix or stick to the green.
html = html.replace(/--first-color: #22c55e;/g, '--first-color: #174c2f;');
html = html.replace(/--first-color-alt: #16a34a;/g, '--first-color-alt: #10331f;');
html = html.replace(/--first-color-dark: #15803d;/g, '--first-color-dark: #092013;');

// 3. Change header-bg to a luxurious dark green gradient
html = html.replace(
    /background: linear-gradient\(135deg, #020617 0%, #0f172a 100%\);/,
    'background: linear-gradient(135deg, #0a1c11 0%, #174c2f 100%);'
);

// 4. Remove Aurora effect (looks too techy, replace with a subtle golden glow if possible, or just remove)
html = html.replace(/<div class="header-aurora"><\/div>/g, '');
html = html.replace(/<div class="header-aurora right"><\/div>/g, '');

// Also change button backgrounds to dark green instead of slate
html = html.replace(/--btn-bg: #1e293b;/g, '--btn-bg: #10331f;');
html = html.replace(/--btn-bg: rgba\(255, 255, 255, 0\.05\);/g, '--btn-bg: rgba(23, 76, 47, 0.4);'); // For dark mode buttons

fs.writeFileSync(file, html, 'utf8');
console.log('DParfum styling applied.');
