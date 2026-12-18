const fs = require('fs');

const styleReplacements = [
    {
        pattern: /style="color:\s*var\(--first-color\);?"/g,
        class: 'text-first-color'
    },
    {
        pattern: /style="background:\s*rgba\(255,255,255,0\.02\);\s*border:\s*1px\s*solid\s*var\(--premium-border\);\s*border-radius:\s*0\.5rem;\s*padding:\s*1\.5rem;\s*cursor:\s*pointer;?"/g,
        class: 'accordion-header-box'
    },
    {
        pattern: /style="font-weight:\s*700;\s*color:\s*var\(--title-color\);\s*list-style:\s*none;\s*display:\s*flex;\s*justify-content:\s*space-between;\s*align-items:\s*center;?"/g,
        class: 'accordion-title'
    },
    {
        pattern: /style="color:\s*var\(--text-color\);\s*margin-top:\s*1rem;\s*font-size:\s*var\(--small-font-size\);?"/g,
        class: 'accordion-content-text'
    },
    {
        pattern: /style="background:\s*var\(--glass-bg\);\s*padding:\s*2\.5rem;\s*border-radius:\s*1rem;\s*border:\s*1px\s*solid\s*var\(--glass-border\);\s*position:\s*relative;\s*transition:\s*\.4s;?"/g,
        class: 'premium-card'
    }
];

const cssToAdd = `
/* --- Utility Classes Migrated from Inline Styles --- */
.text-first-color { color: var(--first-color) !important; }
.accordion-header-box { background: rgba(255,255,255,0.02); border: 1px solid var(--premium-border); border-radius: 0.5rem; padding: 1.5rem; cursor: pointer; }
.accordion-title { font-weight: 700; color: var(--title-color); list-style: none; display: flex; justify-content: space-between; align-items: center; }
.accordion-content-text { color: var(--text-color); margin-top: 1rem; font-size: var(--small-font-size); }
.premium-card { background: var(--glass-bg); padding: 2.5rem; border-radius: 1rem; border: 1px solid var(--glass-border); position: relative; transition: .4s; }
`;

// Append CSS
let styleCss = fs.readFileSync('style.css', 'utf8');
if (!styleCss.includes('.accordion-header-box')) {
    fs.writeFileSync('style.css', styleCss + cssToAdd, 'utf8');
}

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
let updatedFiles = 0;

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    let changed = false;
    
    styleReplacements.forEach(rep => {
        // Find tags containing the style
        const tagRegex = new RegExp(`<[^>]*?${rep.pattern.source}[^>]*?>`, 'g');
        content = content.replace(tagRegex, (match) => {
            changed = true;
            // Remove the style attribute
            let newTag = match.replace(new RegExp(`\\s*${rep.pattern.source}`), '');
            
            // Inject class
            if (newTag.includes('class="')) {
                newTag = newTag.replace('class="', `class="${rep.class} `);
            } else {
                newTag = newTag.replace(/<([a-zA-Z0-9]+)/, `<$1 class="${rep.class}"`);
            }
            return newTag;
        });
    });
    
    if (changed) {
        fs.writeFileSync(f, content, 'utf8');
        updatedFiles++;
    }
});
console.log('Arquivos HTML refatorados (Estilos Inline):', updatedFiles);
