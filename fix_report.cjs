const fs = require('fs');

let index = fs.readFileSync('index.html', 'utf8');

// 1. Ajustar o rodapé com o endereço de Mangaratiba e mapa
const footerAddressRegex = /Rio de Janeiro, RJ/i;
if (index.match(footerAddressRegex)) {
    index = index.replace(footerAddressRegex, 'Praia do Saco, Mangaratiba - RJ (Atendimento local na Costa Verde e remoto para todo o Brasil)');
}

// Ensure Map is in footer (if it's not already there exactly as requested)
if (!index.includes('Praia do Saco, Mangaratiba - RJ')) {
    // try to find the old text if regex failed
    index = index.replace(/Localização:.*?<\/p>/i, '<p>Localização: Praia do Saco, Mangaratiba - RJ (Atendimento local na Costa Verde e remoto para todo o Brasil)</p>');
}

// 2. Atualizar botões de serviços para URLs externas (Arquitetura Multipágina)
// We need to replace href="#servicos" or similar anchors on the service cards to point to the actual pages.
// We'll search for specific card links.

index = index.replace(/href="[^"]*"([^>]*)>.*?Fazer meu site/gi, 'href="criacao-de-sites.html"$1>Fazer meu site');
index = index.replace(/href="[^"]*"([^>]*)>.*?CurrículoClick/gi, 'href="curriculoclick.html"$1>Acessar CurrículoClick');
index = index.replace(/href="[^"]*"([^>]*)>.*?Recuperar GOV\.BR/gi, 'href="recuperacao-gov-br.html"$1>Recuperar GOV.BR');
index = index.replace(/href="[^"]*"([^>]*)>.*?Manutenção/gi, 'href="manutencao-notebooks.html"$1>Ver Manutenções');

// We also need to be careful not to break the generic nav links if they say "CurrículoClick" but we already fixed the navbar in step 2.
// Let's just do a blanket replacement for buttons that say "Saiba mais", "Ver detalhes" if they are in the context of services.
// To be safe, let's write changes back
fs.writeFileSync('index.html', index, 'utf8');

console.log('Rodapé e botões atualizados na index.');
