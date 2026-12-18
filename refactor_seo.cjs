const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html') && f !== 'googlea2bc31b871d1287d.html');

let updatedSeo = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let changed = false;
    
    const pageName = file.replace('.html', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    
    // Add missing title
    if (!/<title>.*<\/title>/i.test(content)) {
        if (content.includes('<head>')) {
            content = content.replace('<head>', `<head>\n    <title>${pageName} | Digital Objetiva</title>`);
            changed = true;
        }
    }
    
    // Add missing meta description
    if (!/<meta name="description"/i.test(content)) {
        if (content.includes('<head>')) {
            content = content.replace('<head>', `<head>\n    <meta name="description" content="Serviços profissionais e soluções de tecnologia em ${pageName} com a Digital Objetiva. Especialistas em infraestrutura, redes e suporte corporativo.">`);
            changed = true;
        }
    }
    
    // Add canonical link
    if (!/<link rel="canonical"/i.test(content)) {
        if (content.includes('<head>')) {
            content = content.replace('<head>', `<head>\n    <link rel="canonical" href="https://digitalobjetiva.shop/${file}">`);
            changed = true;
        }
    }
    
    if (changed) {
        fs.writeFileSync(file, content, 'utf8');
        updatedSeo++;
    }
});

console.log(`SEO atualizado em ${updatedSeo} arquivos.`);
