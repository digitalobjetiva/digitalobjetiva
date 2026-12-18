const fs = require('fs');

// 1. Criar a página planos-mensais-de-ti.html baseada na solucoes-empresas.html
let template = fs.readFileSync('solucoes-empresas.html', 'utf8');

// Atualizar Meta tags e Título
template = template.replace(/<title>.*?<\/title>/i, '<title>Planos Mensais de TI para Empresas | Digital Objetiva</title>');
template = template.replace(/<meta name="description" content=".*?">/i, '<meta name="description" content="Planos mensais de suporte técnico e manutenção preventiva de TI para escritórios, advogados e clínicas. Garanta a estabilidade do seu negócio.">');
template = template.replace(/<link rel="canonical" href=".*?">/i, '<link rel="canonical" href="https://digitalobjetiva.shop/planos-mensais-de-ti.html">');

const newMainContent = `
    <main class="l-main">
        <section class="section subpage-hero bg-blue-light">
            <div class="bd-grid">
                <i class="fa-solid fa-handshake" style="font-size: 3rem; color: var(--first-color); margin-bottom: 2rem; display: block;"></i>
                <span class="section-subtitle">Estabilidade & Prevenção para Negócios</span>
                <h1 style="font-size: var(--biggest-font-size); margin-bottom: 1rem;">Planos Mensais de <b>Suporte em TI</b></h1>
                <p style="max-width: 700px; margin: 0 auto 2.5rem;">Sua empresa não pode parar. Oferecemos contratos de manutenção preventiva e corretiva para garantir que seus computadores, redes e sistemas funcionem perfeitamente todos os dias.</p>
                <div style="margin-bottom: 2rem;">
                    <span style="background: rgba(14, 165, 233, 0.1); color: var(--first-color); padding: 0.6rem 1.2rem; border-radius: 0.5rem; font-weight: 700; font-size: 1.1rem; border: 1px solid var(--first-color);">
                        🛡️ Proteção Contínua para o seu Caixa e Equipe
                    </span>
                </div>
                <a href="https://wa.me/5521970707616?text=Olá!%20Tenho%20interesse%20nos%20planos%20mensais%20de%20TI%20para%20minha%20empresa." class="button">
                    <i class="fa-brands fa-whatsapp"></i> Solicitar Orçamento Personalizado
                </a>
            </div>
        </section>

        <section class="section">
            <div class="bd-grid">
                <div class="section-title_container center">
                    <h2 class="section-title">O Que Está <b>Incluso?</b></h2>
                    <p class="section-description">Nossos contratos cobrem toda a infraestrutura tecnológica do seu escritório ou comércio.</p>
                </div>
                
                <div class="servicos_grid" style="margin-top: 3rem;">
                    <!-- Card 1 -->
                    <div class="servico-card">
                        <div class="servico_icon"><i class="fa-solid fa-headset"></i></div>
                        <h3>Suporte Remoto Ilimitado</h3>
                        <p>Atendimento imediato via AnyDesk para resolver travamentos de sistema, problemas com impressoras e configuração de e-mails corporativos.</p>
                    </div>
                    <!-- Card 2 -->
                    <div class="servico-card">
                        <div class="servico_icon"><i class="fa-solid fa-shield-virus"></i></div>
                        <h3>Manutenção Preventiva</h3>
                        <p>Limpeza regular de arquivos temporários, atualização de antivírus, verificação de integridade dos discos e backups em nuvem para evitar perda de dados.</p>
                    </div>
                    <!-- Card 3 -->
                    <div class="servico-card">
                        <div class="servico_icon"><i class="fa-solid fa-network-wired"></i></div>
                        <h3>Gestão de Redes (Wi-Fi/Cabo)</h3>
                        <p>Monitoramento de rede para garantir velocidade constante, configuração de roteadores de alta performance e bloqueio de sites indesejados.</p>
                    </div>
                    <!-- Card 4 -->
                    <div class="servico-card">
                        <div class="servico_icon"><i class="fa-solid fa-screwdriver-wrench"></i></div>
                        <h3>Visitas Presenciais (Regional)</h3>
                        <p>Para casos físicos complexos (placas queimadas, troca de peças), oferecemos visitas técnicas ou recolhimento prioritário dos equipamentos na Costa Verde.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="section bg-blue-light">
            <div class="bd-grid" style="text-align: center;">
                <h2 class="section-title">Evite Prejuízos. <b>Terceirize o seu TI.</b></h2>
                <p style="color: var(--text-color); margin: 1rem auto 2rem; max-width: 600px;">
                    Manter um funcionário de TI custa caro. Com nosso plano mensal, sua clínica, escritório ou pousada conta com uma equipe especializada inteira por uma fração do preço.
                </p>
                <a href="https://wa.me/5521970707616?text=Quero%20terceirizar%20o%20TI%20do%20meu%20negócio." class="button" style="background: var(--title-color);">
                    Falar com um Especialista Agora
                </a>
            </div>
        </section>
    </main>
`;

// Replace everything inside <main> to </main>
template = template.replace(/<main class="l-main">[\s\S]*?<\/main>/i, newMainContent);
fs.writeFileSync('planos-mensais-de-ti.html', template, 'utf8');
console.log('Página planos-mensais-de-ti.html criada com sucesso.');

// 2. Atualizar o index.html para apontar para a nova página
let indexHtml = fs.readFileSync('index.html', 'utf8');
indexHtml = indexHtml.replace(
    /<a href="solucoes-empresas\.html" class="dropdown_item">\s*<div class="nav_icon_box"><i class="fa-solid fa-handshake"><\/i><\/div>\s*<div class="dropdown_item-text">\s*<span class="dropdown_item-title">Planos Mensais de TI<\/span>\s*<span class="dropdown_item-desc">Contratos preventivos de TI<\/span>\s*<\/div>\s*<\/a>/i,
    `<a href="planos-mensais-de-ti.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-handshake"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Planos Mensais de TI</span>
                    <span class="dropdown_item-desc">Contratos preventivos de TI</span>
                </div>
            </a>`
);
fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Link corrigido no menu principal.');

// 3. Adicionar no sitemap.xml
let sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const date = new Date().toISOString().split('T')[0];
if (!sitemap.includes('planos-mensais-de-ti.html')) {
    const newEntry = `
  <url>
    <loc>https://digitalobjetiva.shop/planos-mensais-de-ti.html</loc>
    <lastmod>${date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
    sitemap = sitemap.replace('</urlset>', newEntry);
    fs.writeFileSync('sitemap.xml', sitemap, 'utf8');
    console.log('Sitemap atualizado.');
}
