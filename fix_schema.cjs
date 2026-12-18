const fs = require('fs');
const path = require('path');

const dir = __dirname;

fs.readdir(dir, (err, files) => {
    if (err) {
        console.error('Erro ao ler diretório:', err);
        return;
    }

    const htmlFiles = files.filter(f => f.endsWith('.html'));
    let modifiedCount = 0;

    htmlFiles.forEach(file => {
        const filePath = path.join(dir, file);
        const content = fs.readFileSync(filePath, 'utf8');

        // Regex para buscar "@type": "Product" e substituir por "@type": "Service"
        // Vamos garantir que pegamos exatamente a ocorrência certa.
        const newContent = content.replace(/"@type"\s*:\s*"Product"/g, '"@type": "Service"');

        if (content !== newContent) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            modifiedCount++;
            console.log(`Atualizado: ${file}`);
        }
    });

    console.log(`\nConcluído! ${modifiedCount} arquivos HTML foram atualizados.`);
});
