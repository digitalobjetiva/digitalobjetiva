const fs = require('fs');

let index = fs.readFileSync('index.html', 'utf8');
const faqRegex = /<section class="section faq"[^>]*>[\s\S]*?<\/section>/i;
const faqMatch = index.match(faqRegex);
if (!faqMatch) {
    console.error("FAQ nao encontrado no index");
    process.exit(1);
}
let novoFaq = faqMatch[0];

let faqPage = fs.readFileSync('faq.html', 'utf8');
// Fix hero section title
faqPage = faqPage.replace(/<h1 class="section-title"[^>]*>.*?<\/h1>/i, '<h1 class="section-title">Perguntas Frequentes (FAQ)</h1>');
faqPage = faqPage.replace(/<p class="section-description"[^>]*>.*?<\/p>/i, '<p class="section-description">Tire suas dúvidas sobre serviços e pagamentos.</p>');

// Replace the main body section (it's the second section)
faqPage = faqPage.replace(/<section class="section">[\s\S]*?<\/section>/i, novoFaq);

fs.writeFileSync('faq.html', faqPage, 'utf8');
console.log('faq.html corrigida com sucesso.');
