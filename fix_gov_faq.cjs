const fs = require('fs');

let content = fs.readFileSync('recuperacao-gov-br.html', 'utf8');

// Atualiza o background, border, border-radius e class
content = content.replace(
    /<details style="background: var\(--container-color\); padding: 1\.5rem; border-radius: 1rem; border: 1px solid var\(--glass-border\); cursor: pointer;">/g,
    '<details class="faq-item" style="background: rgba(255,255,255,0.02); border: 1px solid var(--premium-border); border-radius: 0.5rem; padding: 1.5rem; cursor: pointer;">'
);

// Atualiza o icone de plus para chevron-down
content = content.replace(
    /<i class="fa-solid fa-plus" style="font-size: 0\.8rem; color: var\(--first-color\);"><\/i>/g,
    '<i class="fa-solid fa-chevron-down" style="color: var(--first-color);"></i>'
);

// Atualiza o tamanho da fonte do parágrafo
content = content.replace(
    /<p style="margin-top: 1rem; color: var\(--text-color\); line-height: 1\.6;">/g,
    '<p style="color: var(--text-color); margin-top: 1rem; font-size: var(--small-font-size);">'
);

fs.writeFileSync('recuperacao-gov-br.html', content, 'utf8');
console.log("Design do FAQ da página gov.br atualizado com sucesso!");
