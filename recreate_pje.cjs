const fs = require('fs');

const baseHtml = fs.readFileSync('suporte-tecnico-remoto.html', 'utf8');

function createPage(filename, title, subtitle, mainTitle, desc, waMsg, icon, highlights) {
    let newHtml = baseHtml.replace(/<title>.*?<\/title>/, `<title>${title} | Digital Objetiva</title>`);
    newHtml = newHtml.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${desc}">`);
    
    const mainStart = newHtml.indexOf('<main class="l-main">');
    const footerStart = newHtml.indexOf('<footer class="footer">');
    
    if (mainStart === -1 || footerStart === -1) {
        console.error("Could not find main or footer in base file");
        return;
    }
    
    const preMain = newHtml.substring(0, mainStart + '<main class="l-main">\n'.length);
    const postFooter = newHtml.substring(footerStart);
    
    let specsHtml = '';
    highlights.forEach(h => {
        specsHtml += `
                    <div class="spec-box" style="background: var(--container-color); padding: 2.5rem; border-radius: 1rem; border: 1px solid var(--glass-border); display: flex; flex-direction: column; align-items: center; text-align: center;">
                        <i class="${h.icon}" style="font-size: 2.5rem; color: var(--first-color); margin-bottom: 1.5rem;"></i>
                        <h3>${h.title}</h3>
                        <p>${h.desc}</p>
                    </div>`;
    });

    const newMain = `
        <section class="section subpage-hero bg-blue-light">
            <div class="bd-grid" style="text-align: center;">
                <i class="${icon}" style="font-size: 3rem; color: var(--first-color); margin-bottom: 2rem; display: block;"></i>
                <span class="section-subtitle">${subtitle}</span>
                <h1 style="font-size: var(--biggest-font-size); margin-bottom: 1rem;">${mainTitle}</h1>
                <p style="max-width: 700px; margin: 0 auto 2.5rem;">${desc}</p>
                <div style="margin-bottom: 2rem;">
                    <span class="price-badge">
                        🛠️ Suporte a partir de <b>R$ 90,00</b> no Pix
                    </span>
                </div>
                <a href="https://wa.me/5521970707616?text=${encodeURIComponent(waMsg)}" class="button">
                    <i class="fa-solid fa-headset"></i> Agendar Atendimento
                </a>
                <p style="font-size: 0.85rem; margin-top: 1.5rem; color: var(--text-color); opacity: 0.8;">
                    <i class="fa-solid fa-user-check"></i> Atendimento realizado por especialistas via AnyDesk ou TeamViewer.
                </p>
            </div>
        </section>
        
        <section class="section">
            <div class="bd-grid">
                <div class="section-title_container center">
                    <h2 class="section-title">O que nós <b>resolvemos?</b></h2>
                    <p class="section-description">Benefícios reais para você parar de sofrer com tecnologia e resolver seu problema no mesmo dia.</p>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin-top: 3rem;">
                    ${specsHtml}
                </div>
                
                <!-- Processo Remoto Section -->
                <div class="seguranca-box" style="background: rgba(14, 165, 233, 0.03); border: 2px dashed rgba(14, 165, 233, 0.2); padding: 4rem 2rem; border-radius: 2rem; margin-top: 6rem; text-align: center;">
                    <h2 style="margin-bottom: 2rem; color: var(--title-color);">Como funciona o Suporte Remoto?</h2>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem;">
                        <div>
                            <span style="font-size: 2.5rem; font-weight: 800; color: var(--first-color); opacity: 0.3;">01</span>
                            <h4 style="margin-bottom: 0.5rem; color: var(--title-color);">Você nos chama</h4>
                            <p>Relata o problema via botão de WhatsApp e agendamos a conexão.</p>
                        </div>
                        <div>
                            <span style="font-size: 2.5rem; font-weight: 800; color: var(--first-color); opacity: 0.3;">02</span>
                            <h4 style="margin-bottom: 0.5rem; color: var(--title-color);">Baixa o Programa</h4>
                            <p>Enviamos um link seguro do AnyDesk ou TeamViewer para acesso temporário.</p>
                        </div>
                        <div>
                            <span style="font-size: 2.5rem; font-weight: 800; color: var(--first-color); opacity: 0.3;">03</span>
                            <h4 style="margin-bottom: 0.5rem; color: var(--title-color);">Resolvemos</h4>
                            <p>Assumimos o controle do seu mouse remotamente e resolvemos tudo na sua frente.</p>
                        </div>
                    </div>
                    <div style="margin-top: 3rem; text-align: center;">
                         <p style="font-weight: 600; margin-bottom: 1.5rem;"><i class="fa-solid fa-shield-halved" style="color: #10b981; margin-right: 0.5rem;"></i> Seguro: Você acompanha tudo o que o técnico faz em tempo real e pode encerrar a conexão a qualquer momento.</p>
                         <a href="https://wa.me/5521970707616?text=${encodeURIComponent(waMsg)}" class="button button-whatsapp"><i class="fa-brands fa-whatsapp"></i> Resolver meu problema agora no WhatsApp</a>
                    </div>
                </div>
            </div>
        </section>
    </main>
    `;
    
    const finalHtml = preMain + newMain + postFooter;
    fs.writeFileSync(filename, finalHtml, 'utf8');
    console.log(`Updated ${filename}`);
}

createPage(
    'suporte-pje-advogados.html',
    'Suporte para Advogados',
    'Especialistas em Tribunais',
    'Tribunais, Tokens e <b>PJe (OAB)</b>',
    'Resolvemos problemas de bloqueios em acessos judiciais (TRT, TJ, TRF). Configuramos seu Token, Certificado Digital, assinadores Shodõ e as versões exatas do Java.',
    'Olá! Sou advogado e preciso de ajuda remota com meu PJe/Token/Java.',
    'fa-solid fa-scale-balanced',
    [
        { icon: 'fa-solid fa-building-columns', title: 'Portais de Tribunais', desc: 'Desbloqueamos acessos problemáticos aos sistemas do TRT, TJ, TRF e PJe em todo o Brasil.' },
        { icon: 'fa-solid fa-key', title: 'Tokens & Certificados', desc: 'Instalação limpa dos drivers corretos do seu certificado digital (A1 ou A3) e Token (e-CPF/e-CNPJ).' },
        { icon: 'fa-brands fa-java', title: 'Java & Assinadores', desc: 'Configuração exata das políticas do Java, Shodõ e PJeOffice para que o botão de assinar funcione sem erros.' }
    ]
);
