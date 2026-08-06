const fs = require('fs');

let index = fs.readFileSync('index.html', 'utf8');

// Fix 1: Footer address
const footerAddressRegex = /Rio de Janeiro, RJ/i;
if (index.match(footerAddressRegex)) {
    index = index.replace(footerAddressRegex, 'Praia do Saco, Mangaratiba - RJ (Atendimento local na Costa Verde e remoto para todo o Brasil)');
} else if (!index.includes('Praia do Saco, Mangaratiba - RJ')) {
    index = index.replace(/Localização:.*?<\/p>/i, '<p>Localização: Praia do Saco, Mangaratiba - RJ (Atendimento local na Costa Verde e remoto para todo o Brasil)</p>');
}

// Fix 2: #social -> gestao-redes-sociais.html
index = index.replace(/href="#social"/g, 'href="gestao-redes-sociais.html"');

// Fix 3: Button links
index = index.replace(/href="[^"]*"([^>]*)>.*?Fazer meu site/gi, 'href="criacao-de-sites.html"$1>Fazer meu site');
index = index.replace(/href="[^"]*"([^>]*)>.*?CurrículoClick/gi, 'href="curriculoclick.html"$1>Acessar CurrículoClick');
index = index.replace(/href="[^"]*"([^>]*)>.*?Recuperar GOV\.BR/gi, 'href="recuperacao-gov-br.html"$1>Recuperar GOV.BR');
index = index.replace(/href="[^"]*"([^>]*)>.*?Manutenção/gi, 'href="manutencao-notebooks.html"$1>Ver Manutenções');

fs.writeFileSync('index.html', index, 'utf8');
console.log("Safe index update complete.");
