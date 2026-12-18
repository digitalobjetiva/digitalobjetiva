const fs = require('fs');
const path = require('path');

// 1. Add CSS class to style.css
let cssContent = fs.readFileSync('style.css', 'utf8');
if (!cssContent.includes('.price-badge')) {
    const cssBlock = `\n
/* --- Responsive Price Badge --- */
.price-badge {
    display: inline-block;
    max-width: 100%;
    background: rgba(14, 165, 233, 0.1);
    color: var(--first-color);
    padding: clamp(0.4rem, 2vw, 0.6rem) clamp(0.8rem, 4vw, 1.2rem);
    border-radius: 0.5rem;
    font-weight: 700;
    font-size: clamp(0.85rem, 3.5vw, 1.1rem);
    border: 1px solid var(--first-color);
    text-align: center;
    white-space: normal;
    line-height: 1.4;
    box-sizing: border-box;
}
`;
    fs.writeFileSync('style.css', cssContent + cssBlock, 'utf8');
}

// 2. Replace inline styles in HTML files
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

let changedFiles = 0;
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Regex to match the exact inline style or variations of it
    const regex = /<span style="background:\s*rgba\(14,\s*165,\s*233,\s*0\.1\);\s*color:\s*var\(--first-color\);\s*padding:\s*0\.6rem\s*1\.2rem;\s*border-radius:\s*0\.5rem;\s*font-weight:\s*700;\s*font-size:\s*1\.1rem;\s*border:\s*1px\s*solid\s*var\(--first-color\);?">/g;
    
    if (regex.test(content)) {
        content = content.replace(regex, '<span class="price-badge">');
        fs.writeFileSync(file, content, 'utf8');
        changedFiles++;
    }
});

console.log(`Badges atualizados em ${changedFiles} arquivos.`);
