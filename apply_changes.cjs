const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Etapa 5: Lazy loading (adicionar em todas as tags img que não tem)
    content = content.replace(/<img(?![^>]*loading="lazy")/gi, '<img loading="lazy"');
    
    // Etapa 6: Canonical URL
    const canonical = `<link rel="canonical" href="https://digitalobjetiva.shop/${file}">`;
    if (!content.match(/<link\s+rel="canonical"/i)) {
        content = content.replace(/<\/head>/i, `    ${canonical}\n</head>`);
    }

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
    }
});

// Etapa 1: Title Index
let index = fs.readFileSync('index.html', 'utf8');
index = index.replace(/<title>.*?<\/title>/i, '<title>Serviços Digitais, Suporte Remoto e Criação de Sites na Costa Verde | Digital Objetiva</title>');

fs.writeFileSync('index.html', index, 'utf8');

// Rename files and update links (Etapa 2)
try { fs.renameSync('curriculo-profissional-online.html', 'curriculoclick.html'); } catch(e){}
try { fs.renameSync('conta-gov.html', 'recuperacao-gov-br.html'); } catch(e){}

const allHtmls = fs.readdirSync('.').filter(f => f.endsWith('.html'));
allHtmls.forEach(f => {
    let c = fs.readFileSync(f, 'utf8');
    c = c.replace(/curriculo-profissional-online\.html/g, 'curriculoclick.html');
    c = c.replace(/conta-gov\.html/g, 'recuperacao-gov-br.html');
    fs.writeFileSync(f, c, 'utf8');
});
console.log('Feito!');
