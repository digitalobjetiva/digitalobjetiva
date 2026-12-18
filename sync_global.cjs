const fs = require('fs');
const path = require('path');

let indexHtml = fs.readFileSync('index.html', 'utf8');

// 1. Injetar o link no rodapé da página Home (depois de Empresas & IA)
const oldFooterLink = '<li><a href="solucoes-empresas.html">Empresas & IA</a></li>';
const newFooterLink = '<li><a href="solucoes-empresas.html">Empresas & IA</a></li>\n                        <li><a href="planos-mensais-de-ti.html">Planos Mensais de TI</a></li>';

indexHtml = indexHtml.replace(oldFooterLink, newFooterLink);
fs.writeFileSync('index.html', indexHtml, 'utf8');

// 2. Extrair o Header (nav) atualizado do index.html
const navRegex = /<nav class="nav bd-grid">[\s\S]*?<\/nav>/i;
const navMatch = indexHtml.match(navRegex);
const newNav = navMatch[0];

// 3. Extrair o Footer atualizado do index.html
const footerRegex = /<footer class="footer">[\s\S]*?<\/footer>/i;
const footerMatch = indexHtml.match(footerRegex);
const newFooter = footerMatch[0];

// 4. Sincronizar em todas as páginas HTML
const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html') && f !== 'index.html');
let count = 0;

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let changed = false;
    
    // Atualiza o nav (menu)
    if (content.match(navRegex)) {
        content = content.replace(navRegex, newNav);
        changed = true;
    }
    
    // Atualiza o footer
    if (content.match(footerRegex)) {
        content = content.replace(footerRegex, newFooter);
        changed = true;
    }
    
    if (changed) {
        fs.writeFileSync(file, content, 'utf8');
        count++;
    }
});

console.log(`Sucesso! Header e Footer sincronizados perfeitamente em ${count} páginas.`);
