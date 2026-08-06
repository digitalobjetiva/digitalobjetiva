const fs = require('fs');

let indexHtml = fs.readFileSync('index.html', 'utf8');

// 1. Change "Sobre Nós" to "Sobre"
indexHtml = indexHtml.replace(
    /<span>Sobre Nós<\/span>/g,
    '<span>Sobre</span>'
);

// 2. Remove CurrículoClick from the bottom (where it currently is before Contato)
const curriculoRegex = /\s*<li class="nav_item"><a href="curriculoclick\.html" class="nav_link"><div class="mobile_nav_icon_box"><i class="fa-solid fa-file-lines"><\/i><\/div><span>CurrículoClick<\/span><\/a><\/li>/g;

// Extrair o item e depois apagar da base
const curriculoItem = '\n    <li class="nav_item"><a href="curriculoclick.html" class="nav_link"><div class="mobile_nav_icon_box"><i class="fa-solid fa-file-lines"></i></div><span>CurrículoClick</span></a></li>';

indexHtml = indexHtml.replace(curriculoRegex, '');

// 3. Inject CurrículoClick right after "Sobre"
const sobreRegex = /<li class="nav_item"><a href="sobre-nos\.html" class="nav_link"><div class="mobile_nav_icon_box"><i class="fa-solid fa-circle-info"><\/i><\/div><span>Sobre<\/span><\/a><\/li>/i;

const sobreMatch = indexHtml.match(sobreRegex);
if (sobreMatch) {
    indexHtml = indexHtml.replace(sobreRegex, sobreMatch[0] + curriculoItem);
}

fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Menu reordenado no index.html: "Sobre" e "CurrículoClick" na frente.');
