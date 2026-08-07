const fs = require('fs');
const path = require('path');

// 1. Update style.css
const styleFile = 'style.css';
let css = fs.readFileSync(styleFile, 'utf8');

// Replace the nav-logo-neon CSS with the masked version for true transparency
const newNavNeonCSS = `
/* Spinning Neon Logo for Nav and Footer */
.nav-logo-neon {
    position: relative;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    padding: 4px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.5);
    border: 1px solid #fff;
    flex-shrink: 0;
}

.nav-logo-neon::before {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    background: conic-gradient(from 0deg, transparent 0%, transparent 60%, var(--first-color) 100%);
    animation: spin-neon 3s linear infinite;
    z-index: -1;
    -webkit-mask: radial-gradient(closest-side, transparent calc(100% - 3px), black calc(100% - 2px));
    mask: radial-gradient(closest-side, transparent calc(100% - 3px), black calc(100% - 2px));
}

@keyframes spin-neon {
    100% { transform: rotate(360deg); }
}

.nav-logo-neon img {
    width: 100%;
    height: auto !important;
    border-radius: 50%;
    object-fit: contain;
    filter: none !important;
    margin: 0 !important;
    padding: 0 !important;
    display: block;
}
`;

// Remove the old nav-logo-neon and footer-logo-neon from style.css
// To be safe, I'll just regex replace the blocks.
css = css.replace(/\/\* Spinning Neon Logo for Nav \*\/[\s\S]*?(?=\/\* Spinning Neon Logo for Footer \*\/|$)/g, '');
css = css.replace(/\/\* Spinning Neon Logo for Footer \*\/[\s\S]*?(?=\/\*|$)/g, '');

css += '\n' + newNavNeonCSS;
fs.writeFileSync(styleFile, css, 'utf8');
console.log('style.css updated with masked true transparent neon.');

// 2. Update HTML files to replace footer-logo-neon with nav-logo-neon
const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

let updatedCount = 0;
for (const file of files) {
    let html = fs.readFileSync(file, 'utf8');
    if (html.includes('footer-logo-neon')) {
        html = html.replace(/footer-logo-neon/g, 'nav-logo-neon');
        fs.writeFileSync(file, html, 'utf8');
        updatedCount++;
    }
}

console.log('Updated ' + updatedCount + ' HTML files to use nav-logo-neon in footer.');
