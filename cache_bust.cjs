const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
let count = 0;

for (const file of htmlFiles) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Cache bust replacing .png" with .png?v=2"
    content = content.replace(/href="img\/favicon\/([^"]+\.png)"/g, 'href="img/favicon/$1?v=2"');
    content = content.replace(/href="img\/favicon\/([^"]+\.ico)"/g, 'href="img/favicon/$1?v=2"');
    
    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        count++;
    }
}
console.log('Cache-bust aplicado em: ' + count + ' arquivos.');
