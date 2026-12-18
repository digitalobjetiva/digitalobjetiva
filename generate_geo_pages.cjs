const fs = require('fs');
const path = require('path');

const cidadesRJ = [
    "Angra dos Reis", "Aperibe", "Araruama", "Areal", "Armacao dos Buzios", "Arraial do Cabo", 
    "Barra do Pirai", "Barra Mansa", "Belford Roxo", "Bom Jardim", "Bom Jesus do Itabapoana", 
    "Cabo Frio", "Cachoeiras de Macacu", "Cambuci", "Campos dos Goytacazes", "Cantagalo", 
    "Carapebus", "Comendador Levy Gasparian", "Conceicao de Macabu", "Cordeiro", "Duas Barras", 
    "Duque de Caxias", "Engenheiro Paulo de Frontin", "Guapimirim", "Iguaba Grande", "Itaborai", 
    "Itaguai", "Italva", "Itaocara", "Itaperuna", "Itatiaia", "Japeri", "Laje do Muriae", 
    "Macae", "Macuco", "Mage", "Mangaratiba", "Marica", "Mendes", "Mesquita", "Miguel Pereira", 
    "Miracema", "Natividade", "Nilopolis", "Niteroi", "Nova Friburgo", "Nova Iguacu", "Paracambi", 
    "Paraiba do Sul", "Paraty", "Paty do Alferes", "Petropolis", "Pinheiral", "Pirai", "Porciuncula", 
    "Porto Real", "Quatis", "Queimados", "Quissama", "Resende", "Rio Bonito", "Rio Claro", 
    "Rio das Flores", "Rio das Ostras", "Rio de Janeiro", "Santa Maria Madalena", "Santo Antonio de Padua", 
    "Sao Fidelis", "Sao Francisco de Itabapoana", "Sao Goncalo", "Sao Joao da Barra", "Sao Joao de Meriti", 
    "Sao Jose de Uba", "Sao Jose do Vale do Rio Preto", "Sao Pedro da Aldeia", "Sao Sebastiao do Alto", 
    "Sapucaia", "Saquarema", "Seropedica", "Silva Jardim", "Sumidouro", "Tangua", "Teresopolis", 
    "Trajano de Moraes", "Tres Rios", "Valenca", "Varre-Sai", "Vassouras", "Volta Redonda"
];

function slugify(text) {
    return text.toString().toLowerCase()
        .replace(/[áàãâä]/g, 'a')
        .replace(/[éèêë]/g, 'e')
        .replace(/[íìîï]/g, 'i')
        .replace(/[óòõôö]/g, 'o')
        .replace(/[úùûü]/g, 'u')
        .replace(/[ç]/g, 'c')
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
}

const template = fs.readFileSync('index.html', 'utf8');

cidadesRJ.forEach(cidade => {
    const slug = slugify(cidade);
    const filename = `${slug}.html`;
    
    // Substituições de SEO (Títulos e descrições)
    let pageContent = template.replace(
        /<title>.*?<\/title>/i, 
        `<title>Suporte Técnico de TI e Currículos em ${cidade} - RJ | Digital Objetiva</title>`
    );
    
    pageContent = pageContent.replace(
        /<meta name="description" content="[^"]*">/i, 
        `<meta name="description" content="Digital Objetiva atende em ${cidade}. Manutenção de computadores, suporte remoto, formatação, criação de sites e currículos de alta conversão.">`
    );
    
    // Substituir Canonical
    pageContent = pageContent.replace(
        /<link rel="canonical" href="https:\/\/digitalobjetiva\.shop\/">/i,
        `<link rel="canonical" href="https://digitalobjetiva.shop/${filename}">`
    );

    // Substituir Hero H1
    pageContent = pageContent.replace(
        /<h1 class="home_title">Serviços Digitais com Clareza<br>e <span>Resultado<\/span><\/h1>/i,
        `<h1 class="home_title">Serviços Digitais e Suporte de TI em <span>${cidade} - RJ</span></h1>`
    );
    
    // Pequena nota no topo para SEO Local
    pageContent = pageContent.replace(
        /<!-- ========== HOME ========== -->/i,
        `<!-- ========== HOME ========== -->\n<!-- SEO LOCAL: ${cidade} -->\n<div style="background: var(--first-color); color: white; text-align: center; padding: 0.5rem; font-size: 0.8rem; font-weight: bold;">Atendimento online para todo o Brasil e suporte especializado na região de ${cidade} - RJ!</div>`
    );

    fs.writeFileSync(filename, pageContent, 'utf8');
});

// Agora atualizar o sitemap.xml para incluir todas essas cidades
let sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const date = new Date().toISOString().split('T')[0];

let sitemapCidades = "";
cidadesRJ.forEach(cidade => {
    const slug = slugify(cidade);
    sitemapCidades += `
  <url>
    <loc>https://digitalobjetiva.shop/${slug}.html</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
});

// Inserir as novas rotas no sitemap antes do fechamento </urlset>
if (!sitemap.includes(slugify(cidadesRJ[0]) + '.html')) {
    sitemap = sitemap.replace('</urlset>', sitemapCidades + '\n</urlset>');
    fs.writeFileSync('sitemap.xml', sitemap, 'utf8');
}

// Atualizar o index.html com banner nacional
let indexHtml = fs.readFileSync('index.html', 'utf8');
if (!indexHtml.includes("Atendimento online para todo o Brasil")) {
    indexHtml = indexHtml.replace(
        /<!-- ========== HOME ========== -->/i,
        `<!-- ========== HOME ========== -->\n<div style="background: var(--first-color); color: white; text-align: center; padding: 0.5rem; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.5px;">🌎 Atendimento online de Suporte Remoto e Currículos para todo o Brasil!</div>`
    );
    fs.writeFileSync('index.html', indexHtml, 'utf8');
}

console.log(`Geradas com sucesso ${cidadesRJ.length} páginas de SEO Local e sitemap atualizado!`);
