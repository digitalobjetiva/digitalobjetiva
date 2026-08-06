const fs = require('fs');

// 1. Pegar o FAQ do index.html
let index = fs.readFileSync('index.html', 'utf8');

// Extrair a secao do FAQ do index.html
const faqMatch = index.match(/<section class="section faq"[^>]*>[\s\S]*?<\/section>/i);
if (!faqMatch) {
    console.error("Secao FAQ nao encontrada no index.");
    process.exit(1);
}
let faqHtml = faqMatch[0];

// 2. Criar a faq.html baseada no sobre-nos.html
let faqPage = fs.readFileSync('sobre-nos.html', 'utf8');

// Atualizar Título
faqPage = faqPage.replace(/<title>.*?<\/title>/i, '<title>Dúvidas Frequentes (FAQ) | Digital Objetiva</title>');

// Substituir o conteudo do Sobre pela section do FAQ
faqPage = faqPage.replace(/<section class="sobre[^>]*>[\s\S]*?<\/section>/i, faqHtml);

fs.writeFileSync('faq.html', faqPage, 'utf8');
console.log("faq.html criada.");

// 3. Adicionar link no rodapé de todos os HTMLs, mas principalmente no index
const allHtmls = fs.readdirSync('.').filter(f => f.endsWith('.html'));

allHtmls.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    
    // Check se já tem
    if (!content.includes('faq.html">Dúvidas Frequentes')) {
        // Inserir antes de "Política de Privacidade" na lista Legal & Compliance
        content = content.replace(/(<li><a href="politica-de-privacidade\.html">)/i, '<li><a href="faq.html">Dúvidas Frequentes (FAQ)</a></li>\n                        $1');
        fs.writeFileSync(f, content, 'utf8');
    }
});
console.log("Links adicionados nos rodapés.");
