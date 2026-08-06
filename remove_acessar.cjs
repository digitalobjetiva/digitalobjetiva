const fs = require('fs');

const allHtmls = fs.readdirSync('.').filter(f => f.endsWith('.html'));
allHtmls.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    // Replace "Acessar CurrículoClick" with "CurrículoClick"
    let newContent = content.replace(/>Acessar CurrículoClick/g, '>CurrículoClick');
    if (newContent !== content) {
        fs.writeFileSync(f, newContent, 'utf8');
    }
});

console.log("Renamed 'Acessar CurrículoClick' to 'CurrículoClick' in all files.");
