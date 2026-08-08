const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
let count = 0;

for (const file of htmlFiles) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Expressão regular para lidar com diferentes espaçamentos/quebras de linha
    content = content.replace(/<i class="fa-solid fa-location-dot"><\/i>(\s*<div>\s*<span>Localiza)/g, '<i class="fa-regular fa-location-dot"></i>$1');
    content = content.replace(/<i class="fa-solid fa-location-dot"><\/i>(\s*<div>\s*<span>Localiza)/g, '<i class="fa-regular fa-map"></i>$1'); // Fallback to map if needed? No, let's stick to location-dot outline if possible. Actually, let's just use regular location dot.
    
    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        count++;
    }
}
console.log('Ícone de localização re-atualizado em: ' + count + ' arquivos.');
