const fs = require('fs');

// Helpers
function copyWithTitle(source, dest, newTitle, descText) {
    let content = fs.readFileSync(source, 'utf8');
    content = content.replace(/<title>.*?<\/title>/i, `<title>${newTitle}</title>`);
    if(descText) {
        content = content.replace(/<meta\s+name="description"\s+content="[^"]*">/i, `<meta name="description" content="${descText}">`);
    }
    fs.writeFileSync(dest, content, 'utf8');
}

// 1. Landing Pages Municípios
const cities = {
    'mangaratiba.html': 'Mangaratiba',
    'angra-dos-reis.html': 'Angra dos Reis',
    'itaguai.html': 'Itaguaí',
    'paraty.html': 'Paraty'
};
for (const [file, city] of Object.entries(cities)) {
    copyWithTitle('index.html', file, `Serviços Digitais e Suporte de TI em ${city} | Digital Objetiva`, `Atendimento digital, suporte remoto e criação de sites em ${city}.`);
}

// 2. Landing Pages Bairros
const bairros = {
    'muriqui.html': 'Muriqui',
    'itacuruca.html': 'Itacuruçá',
    'praia-do-saco.html': 'Praia do Saco',
    'centro-angra.html': 'Centro de Angra',
    'jacuecanga.html': 'Jacuecanga'
};
for (const [file, bairro] of Object.entries(bairros)) {
    copyWithTitle('index.html', file, `Serviços Digitais em ${bairro} | Digital Objetiva`, `Atendimento digital na região de ${bairro}.`);
}

// 3. Advogados
copyWithTitle('index.html', 'suporte-pje-advogados.html', 'Suporte de TI e PJe para Advogados | Digital Objetiva', 'Suporte técnico especializado para advogados, PJe, e-SAJ e certificados digitais.');

// 4. Blog
if (!fs.existsSync('blog')) fs.mkdirSync('blog');
const blogHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Como aumentar o nível da conta GOV.BR para Ouro ou Prata em 2026 | Digital Objetiva</title>
</head>
<body>
    <h1>Como aumentar o nível da conta GOV.BR para Ouro ou Prata em 2026</h1>
    <p>Guia completo para resolver erro de reconhecimento facial e aumentar o nível da sua conta.</p>
    <a href="../recuperacao-gov-br.html">Precisa de ajuda especializada? Fale no WhatsApp! (A partir de R$ 49,90)</a>
</body>
</html>`;
fs.writeFileSync('blog/como-aumentar-nivel-conta-gov-br.html', blogHtml, 'utf8');

// 5. Simulador
const simuladorHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Simulador de Orçamentos | Digital Objetiva</title>
</head>
<body>
    <h1>Simulador de Orçamentos</h1>
    <form id="calc">
        <label><input type="checkbox" value="49.90"> CurrículoClick (R$ 49,90)</label><br>
        <label><input type="checkbox" value="49.90"> Recuperação GOV.BR (R$ 49,90)</label><br>
        <label><input type="checkbox" value="399.00"> Criação de Site (R$ 399,00)</label><br>
        <button type="button" onclick="calcular()">Calcular Total</button>
    </form>
    <h2 id="total">Total: R$ 0,00</h2>
    <script>
        function calcular() {
            let total = 0;
            document.querySelectorAll('input:checked').forEach(e => total += parseFloat(e.value));
            document.getElementById('total').innerText = 'Total: R$ ' + total.toFixed(2).replace('.', ',');
        }
    </script>
</body>
</html>`;
fs.writeFileSync('simulador-orcamento.html', simuladorHtml, 'utf8');

// 6. Index.html updates (Map, Slogan, Pix, Table, Hours)
let index = fs.readFileSync('index.html', 'utf8');

// Map in footer
if (!index.includes('footer_map')) {
    const mapHtml = `
<div class="footer_map" style="margin-top: 2rem;">
    <h3 class="footer_title">Nossa Localização</h3>
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14732.1234!2d-44.0232!3d-22.9599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zTWFuZ2FyYXRpYmEsIFJK!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" width="100%" height="200" style="border:0; border-radius: 8px;" allowfullscreen="" loading="lazy"></iframe>
    <p>Centro, Mangaratiba - RJ</p>
</div>\n`;
    index = index.replace(/(<div class="footer_social">)/i, `${mapHtml}$1`);
}

// Slogan
index = index.replace(/(<h1[^>]*>).*?<\/h1>/i, '$1Tecnologia pensada para quem não entende de tecnologia</h1>');

// Pix / Gancho 49.90
if (!index.includes('destaque-oferta')) {
    const destaqueHtml = `
<div class="destaque-oferta" style="background: #0ea5e9; color: white; padding: 1rem; text-align: center; border-radius: 8px; margin: 1rem 0;">
    <h2>CurrículoClick e Recuperação GOV.BR</h2>
    <p>A partir de apenas <strong>R$ 49,90</strong>. Resolva agora!</p>
    <a href="https://wa.me/5521970707616" class="button" style="background: #25D366; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none; display: inline-block; margin-top: 10px;">Chamar no WhatsApp</a>
    <a href="https://wa.me/5521970707616?text=Gostaria%20de%20pagar%20via%20Pix" class="button" style="background: #32bcad; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none; display: inline-block; margin-top: 10px;">Pagar com Pix na Hora</a>
</div>\n`;
    index = index.replace(/(<section class="home"[^>]*>[\s\S]*?)<a href="index\.html#servicos"/i, `$1 ${destaqueHtml} <a href="index.html#servicos"`);
}

// Hours
index = index.replace(/Seg a Sex: 09h às 19h \| Sáb: 09h às 12h/i, 'Seg a Sex: 09h às 19h | Sáb e Dom: Plantão via WhatsApp');

// Table comparativa e selo 24h
if (!index.includes('comparativo')) {
    const tabelaHtml = `
<section class="comparativo" style="padding: 2rem; background: #f9f9f9; text-align: center;">
    <h2>Por que escolher a Digital Objetiva?</h2>
    <table border="1" style="margin: 0 auto; width: 80%; text-align: left; border-collapse: collapse;">
        <tr style="background: #0ea5e9; color: white;"><th>Critério</th><th>Digital Objetiva</th><th>Agências Tradicionais</th></tr>
        <tr><td>Atendimento</td><td>Direto via WhatsApp</td><td>Tickets e E-mails demorados</td></tr>
        <tr><td>Fidelidade</td><td>Sem contratos presos</td><td>Multas contratuais</td></tr>
        <tr><td>Entrega</td><td>Rápida <strong>(Garantia 24h para serviços expressos)</strong></td><td>Semanas de espera</td></tr>
    </table>
</section>\n`;
    index = index.replace(/(<footer class="footer">)/i, `${tabelaHtml}$1`);
}
fs.writeFileSync('index.html', index, 'utf8');

// 7. Alt tags Costa Verde (globally on all html files)
const allHtmls = fs.readdirSync('.').filter(f => f.endsWith('.html'));
allHtmls.forEach(file => {
    let html = fs.readFileSync(file, 'utf8');
    // Only append if it doesn't already have Costa Verde
    let changed = false;
    html = html.replace(/<img([^>]*)alt="([^"]*)"([^>]*)>/gi, (match, p1, p2, p3) => {
        if (p2.toLowerCase().includes('costa verde')) return match;
        changed = true;
        return `<img${p1}alt="${p2} na Costa Verde"${p3}>`;
    });
    if(changed) fs.writeFileSync(file, html, 'utf8');
});

console.log('Restored without encoding errors!');
