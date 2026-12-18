const fs = require('fs');

let indexHtml = fs.readFileSync('index.html', 'utf8');

// 1. Rename "Manutenção Física" to "Manutenção"
indexHtml = indexHtml.replace(
    /<span>Manutenção Física<\/span>/g,
    '<span>Manutenção</span>'
);

// 2. Add "Contato" as the last option. 
// Right now, the last option is CurrículoClick:
// <li class="nav_item"><a href="curriculoclick.html" class="nav_link"><div class="mobile_nav_icon_box"><i class="fa-solid fa-file-lines"></i></div><span>CurrículoClick</span></a></li>
// </ul>
// I will append the Contato list item before </ul>
const curriculoRegex = /<li class="nav_item"><a href="curriculoclick\.html" class="nav_link"><div class="mobile_nav_icon_box"><i class="fa-solid fa-file-lines"><\/i><\/div><span>CurrículoClick<\/span><\/a><\/li>/i;
const curriculoMatch = indexHtml.match(curriculoRegex);

if (curriculoMatch) {
    const contatoHtml = '\n    <li class="nav_item"><a href="index.html#contato" class="nav_link"><div class="mobile_nav_icon_box"><i class="fa-solid fa-envelope"></i></div><span>Contato</span></a></li>';
    indexHtml = indexHtml.replace(curriculoRegex, curriculoMatch[0] + contatoHtml);
}

fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Menu atualizado no index.html (Física -> Manutenção e Contato adicionado)');
