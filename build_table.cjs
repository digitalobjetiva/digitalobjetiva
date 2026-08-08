const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'curriculoclick.html');
let content = fs.readFileSync(filePath, 'utf8');

const replacementCss = `        /* Estilos para tabela comparativa */
        .comparison-container { margin-top: 3rem; overflow-x: auto; width: 100%; max-width: 100vw; padding-bottom: 1rem; }
        .comparison-table { width: 100%; min-width: 650px; border-collapse: collapse; background: var(--container-color); border-radius: 1rem; overflow: hidden; border: 1px solid var(--glass-border); }
        .comparison-table th, .comparison-table td { padding: 1.5rem; text-align: left; border-bottom: 1px solid var(--glass-border); }
        .comparison-table th { background: rgba(14, 165, 233, 0.1); color: var(--first-color); }
        .comparison-table td i { margin-right: .5rem; }
        .check-icon { color: #25D366; }
        .cross-icon { color: #ef4444; }

        @media screen and (max-width: 768px) {
            .comparison-container { margin-top: 2rem; border-radius: 1rem; }
            .comparison-table th, .comparison-table td { padding: 1rem; font-size: 0.95rem; }
        }`;

content = content.replace(/\/\* Estilos para tabela comparativa \*\/[\s\S]*?\.cross-icon \{ color: #ef4444; \}/, replacementCss);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Tabela comparativa ajustada para responsividade em celulares!');
