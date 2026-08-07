const fs = require('fs');
const path = require('path');

const pages = [
    {
        file: 'diagnostico-remoto-pc.html',
        title: 'Manutenção Remota de PC: Resolva Erros e Falhas | Digital Objetiva',
        desc: 'Seu computador apresenta mensagens de erro ou fecha programas sozinho? Fazemos o diagnóstico e conserto remoto do seu PC.',
        schema: false
    },
    {
        file: 'otimizacao-windows.html',
        title: 'Otimização de PC: Deixe seu Computador Rápido | Digital Objetiva',
        desc: 'Computador lento e travando? Realizamos uma faxina digital completa e otimização do Windows para máxima performance.',
        schema: false
    },
    {
        file: 'otimizacao-gamer.html',
        title: 'Otimização de PC Gamer e Placas de Vídeo | Digital Objetiva',
        desc: 'Aumente seu FPS e reduza o lag. Configuração avançada e otimização do Windows para setups gamers e streamers.',
        schema: { name: 'Otimização de PC Gamer', desc: 'Ajustamos o sistema e a placa de vídeo para extrair o máximo de FPS e desempenho.', price: '120.00' }
    },
    {
        file: 'suporte-pje-advogados.html',
        title: 'Suporte Técnico para Advogados: PJe, Tokens e Certificados',
        desc: 'O PJe travou? Configuramos cadeias de certificados, Shodõ e leitores de token remotamente. Especialistas em TI para advogados.',
        schema: false
    },
    {
        file: 'configuracao-impressoras.html',
        title: 'Configuração e Suporte de Impressoras Wi-Fi | Digital Objetiva',
        desc: 'Sua impressora parou de comunicar com a rede Wi-Fi? Fazemos a instalação remota de drivers e correção de fila de impressão.',
        schema: { name: 'Configuração de Impressoras', desc: 'Reinstalação de drivers e configuração de rede Wi-Fi para impressoras.', price: '90.00' }
    },
    {
        file: 'remocao-de-virus.html',
        title: 'Limpeza e Remoção de Vírus Remota | Digital Objetiva',
        desc: 'Computador com vírus, propagandas invasivas ou malwares? Fazemos a varredura e remoção segura sem precisar formatar.',
        schema: false
    },
    {
        file: 'assistencia-pessoal-ti.html',
        title: 'Assistência Pessoal em TI: Aulas e Configurações | Digital Objetiva',
        desc: 'Dificuldade para usar um programa ou configurar um sistema? Um especialista de TI te ensina na prática remotamente.',
        schema: { name: 'Assistência Pessoal em TI', desc: 'Suporte guiado por um especialista para configuração de sistemas e treinamento.', price: '120.00' }
    }
];

// Update pages
pages.forEach(p => {
    if (!fs.existsSync(p.file)) return;
    let html = fs.readFileSync(p.file, 'utf8');

    // Update <title>
    const titleRegex = /<title>.*?<\/title>/;
    if (titleRegex.test(html)) {
        html = html.replace(titleRegex, `<title>${p.title}</title>`);
    } else {
        html = html.replace('</head>', `    <title>${p.title}</title>\n</head>`);
    }

    // Update <meta name="description">
    const descRegex = /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i;
    const newDesc = `<meta name="description" content="${p.desc}">`;
    if (descRegex.test(html)) {
        html = html.replace(descRegex, newDesc);
    } else {
        html = html.replace('</head>', `    ${newDesc}\n</head>`);
    }

    // Inject Schema if needed
    if (p.schema && !html.includes('application/ld+json')) {
        const schemaScript = `<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@type": "Service",
  "name": "${p.schema.name}",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Digital Objetiva",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Rio de Janeiro",
      "addressRegion": "RJ",
      "addressCountry": "BR"
    }
  },
  "areaServed": {
    "@type": "Country",
    "name": "Brasil"
  },
  "description": "${p.schema.desc}",
  "offers": {
    "@type": "Offer",
    "price": "${p.schema.price}",
    "priceCurrency": "BRL"
  }
}
</script>
</head>`;
        html = html.replace('</head>', schemaScript);
    }

    fs.writeFileSync(p.file, html, 'utf8');
});

// Update robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: https://www.digitalobjetiva.shop/sitemap.xml`;
fs.writeFileSync('robots.txt', robotsTxt, 'utf8');

// Generate Sitemap
const baseUrl = 'https://www.digitalobjetiva.shop';
const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html') && !f.includes('googlea2bc') && !f.includes('404'));
const date = new Date().toISOString().split('T')[0];

let sitemapStr = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
files.forEach(f => {
    sitemapStr += `  <url>\n    <loc>${baseUrl}/${f === 'index.html' ? '' : f}</loc>\n    <lastmod>${date}</lastmod>\n    <changefreq>${f === 'index.html' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${f === 'index.html' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
});
sitemapStr += `</urlset>`;

fs.writeFileSync('sitemap.xml', sitemapStr, 'utf8');
console.log('SEO and Sitemap generated.');
