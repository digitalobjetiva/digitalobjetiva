const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
let updatedFiles = 0;

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    
    // The previous text was: "Todos os direitos reservados. | "
    // The link was removed, leaving just the bar.
    if (content.includes('reservados. |')) {
        content = content.replace(/reservados\.\s*\|\s*/g, 'reservados.');
        fs.writeFileSync(f, content, 'utf8');
        updatedFiles++;
    }
});

console.log('Barra removida em', updatedFiles, 'arquivos.');
