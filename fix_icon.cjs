const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
let count = 0;

for (const file of htmlFiles) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Altera ícone de localização no contato para ficar regular/outline como o relógio
    content = content.replace('<i class="fa-solid fa-location-dot"></i>\n                              <div>\n                                  <span>Localiza', '<i class="fa-regular fa-map"></i>\n                              <div>\n                                  <span>Localiza');
    
    // Tentar fa-regular fa-location-dot para garantir o outline
    content = content.replaceAll('<i class="fa-solid fa-location-dot"></i>\r\n                              <div>\r\n                                  <span>Localiza', '<i class="fa-regular fa-location-dot"></i>\r\n                              <div>\r\n                                  <span>Localiza');
    content = content.replaceAll('<i class="fa-solid fa-location-dot"></i>\n                              <div>\n                                  <span>Localiza', '<i class="fa-regular fa-location-dot"></i>\n                              <div>\n                                  <span>Localiza');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        count++;
    }
}
console.log('Ícone de localização atualizado em: ' + count + ' arquivos.');
