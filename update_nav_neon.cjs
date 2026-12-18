const fs = require('fs');
const path = require('path');

const cssInjection = `
/* Spinning Neon Logo for Nav */
.nav-logo-neon {
    position: relative;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    padding: 6px;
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
}

.nav-logo-neon::after {
    content: '';
    position: absolute;
    inset: 0px;
    border-radius: 50%;
    background: #0f172a;
    z-index: -1;
}

@keyframes spin-neon {
    100% { transform: rotate(360deg); }
}

.nav-logo-neon img {
    width: 100%;
    height: auto !important;
    border-radius: 50%;
    object-fit: contain;
    filter: none !important; /* Override the drop-shadow from earlier */
}
`;

// Update style.css
const styleFile = 'style.css';
let css = fs.readFileSync(styleFile, 'utf8');
if (!css.includes('.nav-logo-neon')) {
    css += cssInjection;
    fs.writeFileSync(styleFile, css, 'utf8');
    console.log('style.css updated with neon styles.');
}

// Update all HTML files
const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

let updatedCount = 0;
for (const file of files) {
    let html = fs.readFileSync(file, 'utf8');
    
    // Find the img inside nav_logo
    // It looks like: <img loading="lazy" src="Logo/logodo.png" alt="..." style="height: 40px;">
    // Or similar variations.
    // We want to replace it with: <div class="nav-logo-neon"><img loading="lazy" src="Logo/logodo.png" alt="..."></div>
    
    // Check if not already wrapped
    if (!html.includes('<div class="nav-logo-neon">')) {
        const regex = /<img\s+loading="lazy"\s+src="(Logo\/logodo\.png|img\/logodo\.png|Logo\/logo-texto\.png|img\/logo-texto\.png|Logo\/logo\.jpg|img\/logo\.jpg)"\s+alt="([^"]*)"[^>]*>/g;
        
        // Let's target the nav_logo specifically
        const navLogoRegex = /<div class="nav_logo">([\s\S]*?)<\/div>/;
        
        let match = html.match(navLogoRegex);
        if (match) {
            let navLogoContent = match[1];
            navLogoContent = navLogoContent.replace(regex, (m, src, alt) => {
                // Ensure we use the round logo (Logo/logodo.png)
                return `<div class="nav-logo-neon">
                        <img loading="lazy" src="Logo/logodo.png" alt="${alt}">
                    </div>`;
            });
            
            html = html.replace(navLogoRegex, `<div class="nav_logo">${navLogoContent}</div>`);
            fs.writeFileSync(file, html, 'utf8');
            updatedCount++;
        }
    }
}

console.log('Updated ' + updatedCount + ' HTML files with neon logo.');
