const fs = require('fs');

// Ler o sobre-nos para resgatar a seção de texto que o usuario gostou
const sobre = fs.readFileSync('sobre-nos.html', 'utf8');
const sobreMatch = sobre.match(/<section class="section">[\s\S]*?<\/section>/i);
if (!sobreMatch) {
    console.error("Secao sobre nao encontrada");
    process.exit(1);
}
const conteudoSobre = sobreMatch[0];

// Ler o faq.html atual
let faq = fs.readFileSync('faq.html', 'utf8');

// Injetar o conteudo Sobre logo antes do FAQ (onde estava antes deu deletar)
faq = faq.replace(/(<section class="section faq" id="faq">)/i, conteudoSobre + '\n\n$1');

fs.writeFileSync('faq.html', faq, 'utf8');
console.log("Informações originais restauradas na página faq.html.");
