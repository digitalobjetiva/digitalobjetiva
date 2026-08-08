const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
let count = 0;

for (const file of htmlFiles) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Texto antigo do footer
    const oldStr = 'Praia do Saco, Mangaratiba - RJ (Atendimento local na Costa Verde e remoto para todo o Brasil)';
    // Novo texto solicitado
    const newStr = 'Costa Verde - RJ (Atendimento local e remoto para todo o Brasil)';
    
    if (content.includes(oldStr)) {
        content = content.replaceAll(oldStr, newStr);
        fs.writeFileSync(filePath, content, 'utf8');
        count++;
    }
}
console.log('Arquivos atualizados: ' + count);
