const fs = require('fs');
const https = require('https');

// Função para formatar o nome da cidade para URL (slug)
function slugify(text) {
    return text.toString().toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove acentos
        .replace(/\s+/g, '-')           // Troca espaços por hifens
        .replace(/[^\w\-]+/g, '')       // Remove não-caracteres
        .replace(/\-\-+/g, '-')         // Remove hifens duplos
        .replace(/^-+/, '')             // Remove hifens do inicio
        .replace(/-+$/, '');            // Remove hifens do fim
}

// Cria uma página copiando o index e alterando as metas
function createPage(fileName, title, description) {
    let content = fs.readFileSync('index.html', 'utf8');
    content = content.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);
    if(description) {
        content = content.replace(/<meta\s+name="description"\s+content="[^"]*">/i, `<meta name="description" content="${description}">`);
    }
    // Update canonical
    content = content.replace(/<link\s+rel="canonical"\s+href="[^"]*">/i, `<link rel="canonical" href="https://digitalobjetiva.shop/${fileName}">`);
    
    fs.writeFileSync(fileName, content, 'utf8');
}

// 1. Busca as cidades da API do IBGE
https.get('https://servicodados.ibge.gov.br/api/v1/localidades/estados/RJ/municipios', (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        const cidades = JSON.parse(data);
        const links = [];

        cidades.forEach(cidade => {
            const nome = cidade.nome;
            const slug = slugify(nome);
            const fileName = `${slug}.html`;
            
            createPage(
                fileName, 
                `Serviços Digitais e Suporte de TI em ${nome} - RJ | Digital Objetiva`, 
                `Atendimento digital, suporte remoto, criação de sites e contas GOV.BR em ${nome}, RJ. Atendimento online imediato pelo WhatsApp.`
            );
            links.push(`https://digitalobjetiva.shop/${fileName}`);
        });

        // 2. Cria a página nacional (Brasil todo)
        createPage(
            'atendimento-nacional.html',
            'Serviços Digitais Online para Todo o Brasil | Digital Objetiva',
            'Currículo online, recuperação de contas GOV.BR e suporte técnico remoto para qualquer cidade do Brasil. Atendimento imediato 100% via WhatsApp.'
        );
        links.push('https://digitalobjetiva.shop/atendimento-nacional.html');

        // 3. Atualiza ou cria o sitemap.xml para indexar no Google
        let sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
        
        // Adiciona as páginas principais e as novas ao sitemap
        const allHtmls = fs.readdirSync('.').filter(f => f.endsWith('.html'));
        allHtmls.forEach(f => {
            sitemapContent += `  <url>\n    <loc>https://digitalobjetiva.shop/${f}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${f === 'index.html' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
        });
        
        sitemapContent += `</urlset>`;
        fs.writeFileSync('sitemap.xml', sitemapContent, 'utf8');

        console.log(`Sucesso! Criadas ${cidades.length} páginas para o RJ e 1 página Nacional. Sitemap atualizado.`);
    });
}).on('error', (e) => {
    console.error(e);
});
