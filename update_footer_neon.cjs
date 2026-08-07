const fs = require('fs');
const path = require('path');

const cssInjection = `
/* Spinning Neon Logo for Footer */
.footer-logo-neon {
    position: relative;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    padding: 8px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.5);
    border: 1px solid #fff;
    flex-shrink: 0;
    margin-bottom: 0.5rem;
}

.footer-logo-neon::before {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    background: conic-gradient(from 0deg, transparent 0%, transparent 60%, var(--first-color) 100%);
    animation: spin-neon 3s linear infinite;
    z-index: -1;
}

.footer-logo-neon::after {
    content: '';
    position: absolute;
    inset: 0px;
    border-radius: 50%;
    background: #0f172a;
    z-index: -1;
}

.footer-logo-neon img {
    width: 100%;
    height: auto !important;
    border-radius: 50%;
    object-fit: contain;
    filter: none !important;
}

/* Ensure the footer logo title and text align nicely if the logo is a block */
.footer_logo {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}
.footer_logo .footer-logo-neon {
    margin-bottom: 15px;
}
`;

// Update style.css
const styleFile = 'style.css';
let css = fs.readFileSync(styleFile, 'utf8');
if (!css.includes('.footer-logo-neon')) {
    css += cssInjection;
    fs.writeFileSync(styleFile, css, 'utf8');
    console.log('style.css updated with footer neon styles.');
}

// Update all HTML files
const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

let updatedCount = 0;
for (const file of files) {
    let html = fs.readFileSync(file, 'utf8');
    
    // Check if not already wrapped in the footer
    if (!html.includes('<div class="footer-logo-neon">')) {
        const regex = /<img\s+loading="lazy"\s+src="(Logo\/logodo\.png|img\/logodo\.png|Logo\/logo-texto\.png|img\/logo-texto\.png|Logo\/logo\.jpg|img\/logo\.jpg)"\s+alt="([^"]*)"[^>]*>/g;
        
        // Target the footer_logo specifically
        const footerLogoRegex = /<div class="footer_logo">([\s\S]*?)<\/div>/;
        
        let match = html.match(footerLogoRegex);
        if (match) {
            let footerLogoContent = match[1];
            footerLogoContent = footerLogoContent.replace(regex, (m, src, alt) => {
                // Ensure we use the round logo (Logo/logodo.png)
                return `<div class="footer-logo-neon">
                        <img loading="lazy" src="Logo/logodo.png" alt="${alt}">
                    </div>`;
            });
            
            html = html.replace(footerLogoRegex, `<div class="footer_logo">${footerLogoContent}</div>`);
            fs.writeFileSync(file, html, 'utf8');
            updatedCount++;
        }
    }
}

console.log('Updated ' + updatedCount + ' HTML files with footer neon logo.');
