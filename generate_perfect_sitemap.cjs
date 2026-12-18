const fs = require('fs');
const path = require('path');

const domain = 'https://www.digitalobjetiva.shop';
const lastmod = '2026-09-08';

// Lista de arquivos ignorados
const ignoredFiles = new Set(['404.html', 'googlea2bc31b871d1287d.html', 'recibo.html', 'simulador-orcamento.html']);

// Categorias e prioridades
const priority09Files = new Set([
  'curriculoclick.html',
  'solucoes-empresas.html',
  'recuperacao-gov-br.html',
  'como-recuperar-senha-govbr.html',
  'vantagens-curriculo-online.html',
  'criacao-de-sites.html',
  'suporte-tecnico-remoto.html',
  'suporte-pje-advogados.html',
  'planos-mensais-de-ti.html',
  'diagnostico-remoto-pc.html',
  'remocao-de-virus.html',
  'otimizacao-windows.html',
  'otimizacao-gamer.html',
  'manutencao-notebooks.html',
  'manutencao-placas-video.html',
  'manutencao-games-joysticks.html',
  'configuracao-impressoras.html',
  'sistemas-automacao.html',
  'presenca-web.html',
  'assistencia-pessoal-ti.html',
  'servicos-digitais.html',
  'consultas-cpf-serasa.html',
  'detran-veiculos.html',
  'documentacao-mei.html',
  'imposto-de-renda.html',
  'segunda-via-contas.html',
  'sobre-nos.html',
  'faq.html'
]);

const priority05Files = new Set([
  'termos-de-uso.html',
  'politica-de-privacidade.html',
  'politica-de-cookies.html',
  'canal-de-etica.html',
  'certificacoes.html'
]);

const dirFiles = fs.readdirSync(__dirname);
const htmlFiles = dirFiles.filter(f => f.endsWith('.html') && !ignoredFiles.has(f));

let entries = [];

// 1. Home Page (prioridade máxima)
entries.push({
  loc: `${domain}/`,
  lastmod: lastmod,
  changefreq: 'daily',
  priority: '1.0'
});

// 2. Ordenar os demais arquivos: primeiro 0.9, depois cidades (0.8), depois institucionais (0.5)
const p09 = [];
const p08 = [];
const p05 = [];

htmlFiles.forEach(file => {
  if (file === 'index.html') return; // Já incluído como '/'

  const cleanSlug = file.replace('.html', '');

  if (priority09Files.has(file)) {
    p09.push({
      loc: `${domain}/${cleanSlug}`,
      lastmod: lastmod,
      changefreq: 'weekly',
      priority: '0.9'
    });
  } else if (priority05Files.has(file)) {
    p05.push({
      loc: `${domain}/${cleanSlug}`,
      lastmod: lastmod,
      changefreq: 'yearly',
      priority: '0.5'
    });
  } else {
    // Cidades e outras páginas de serviços
    p08.push({
      loc: `${domain}/${cleanSlug}`,
      lastmod: lastmod,
      changefreq: 'monthly',
      priority: '0.8'
    });
  }
});

p09.sort((a, b) => a.loc.localeCompare(b.loc));
p08.sort((a, b) => a.loc.localeCompare(b.loc));
p05.sort((a, b) => a.loc.localeCompare(b.loc));

entries = entries.concat(p09, p08, p05);

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
xml += `        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n`;
xml += `        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9\n`;
xml += `        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">\n`;

entries.forEach(e => {
  xml += `  <url>\n`;
  xml += `    <loc>${e.loc}</loc>\n`;
  xml += `    <lastmod>${e.lastmod}</lastmod>\n`;
  xml += `    <changefreq>${e.changefreq}</changefreq>\n`;
  xml += `    <priority>${e.priority}</priority>\n`;
  xml += `  </url>\n`;
});

xml += `</urlset>\n`;

const sitemapPath = path.join(__dirname, 'sitemap.xml');
fs.writeFileSync(sitemapPath, xml, 'utf8');

console.log(`Sucesso! Sitemap gerado com ${entries.length} URLs mapeadas.`);
console.log(`- Prioridade 1.0 (Home): 1`);
console.log(`- Prioridade 0.9 (Produtos e Pilares Centrais): ${p09.length}`);
console.log(`- Prioridade 0.8 (Cidades & Serviços Regionais): ${p08.length}`);
console.log(`- Prioridade 0.5 (Institucionais & Políticas): ${p05.length}`);
