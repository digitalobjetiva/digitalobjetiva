const fs = require('fs');

// 1. Extrair o rodapé perfeito do index.html
const indexHtml = fs.readFileSync('index.html', 'utf8');
const footerRegex = /<footer class="footer">[\s\S]*?<\/footer>/i;
const footerMatch = indexHtml.match(footerRegex);

if (!footerMatch) {
    console.error("Footer não encontrado no index.html");
    process.exit(1);
}
const novoFooter = footerMatch[0];

// 2. Aplicar em todos os arquivos HTML
const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html') && f !== 'index.html');
let count = 0;

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    if (content.match(footerRegex)) {
        content = content.replace(footerRegex, novoFooter);
        fs.writeFileSync(file, content, 'utf8');
        count++;
    }
});

console.log(`Rodapé atualizado com sucesso em ${count} páginas.`);
