const fs = require('fs');

const date = new Date().toISOString().split('T')[0];
const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html') && !f.includes('404'));

let sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

htmlFiles.forEach(file => {
    let priority = '0.8';
    if (file === 'index.html') priority = '1.0';
    else if (file.includes('planos') || file.includes('solucoes') || file.includes('suporte')) priority = '0.9';
    
    // Convert index.html to / for standard SEO
    const loc = file === 'index.html' 
        ? 'https://digitalobjetiva.shop/' 
        : `https://digitalobjetiva.shop/${file}`;

    sitemapContent += `  <url>
    <loc>${loc}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>\n`;
});

sitemapContent += `</urlset>`;

fs.writeFileSync('sitemap.xml', sitemapContent, 'utf8');
console.log(`Sitemap atualizado com ${htmlFiles.length} páginas.`);
