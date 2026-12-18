const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
let count = 0;

for (const file of htmlFiles) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // 1. Reverte o ícone de localização quebrado para o fa-solid (preenchido) que funciona na versão gratuita
    content = content.replace(/<i class="fa-regular fa-location-dot"><\/i>/g, '<i class="fa-solid fa-location-dot"></i>');
    
    // 2. Altera o relógio para fa-solid também, assim os dois ficam 100% no mesmo padrão (preenchidos)
    content = content.replace(/<i class="fa-regular fa-clock"><\/i>/g, '<i class="fa-solid fa-clock"></i>');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        count++;
    }
}
console.log('Ícones padronizados para SOLID em: ' + count + ' arquivos.');
