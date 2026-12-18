const fs = require('fs');

const baseHtml = fs.readFileSync('otimizacao-gamer.html', 'utf8');

// Function to generate page
function createPage(filename, title, subtitle, mainTitle, desc, waMsg, icon, highlights, extraSectionHtml = '') {
    // Replace <title>
    let newHtml = baseHtml.replace(/<title>.*?<\/title>/, `<title>${title} | Digital Objetiva</title>`);
    
    // Replace meta description
    newHtml = newHtml.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${desc}">`);
    
    // Find the <main class="l-main"> block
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
                    <div class="spec-box">
                        <i class="${h.icon}"></i>
                        <h3>${h.title}</h3>
                        <p>${h.desc}</p>
                    </div>`;
    });

    const newMain = `
        <section class="section subpage-hero bg-blue-light">
            <div class="hero_container bd-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); align-items: center; gap: 2rem;">
                <div class="hero_data" style="text-align: left;">
                    <i class="${icon}" style="font-size: 3rem; color: var(--first-color); margin-bottom: 2rem; display: block;"></i>
                    <span class="section-subtitle">${subtitle}</span>
                    <h1 style="font-size: var(--biggest-font-size); margin-bottom: 1rem;">${mainTitle}</h1>
                    <p style="max-width: 700px; margin: 0 auto 2.5rem;">${desc}</p>
                    <div style="margin-top:2.5rem;">
                        <a target="_blank" href="https://wa.me/5521970707616?text=${encodeURIComponent(waMsg)}" class="button button-whatsapp">
                            <i class="fa-brands fa-whatsapp"></i> Agendar Atendimento
                        </a>
                    </div>
                </div>
            </div>
        </section>
        
        <section class="section">
            <div class="bd-grid">
                <div class="section-title_container center">
                    <h2 class="section-title">O que entregamos?</h2>
                    <p class="section-description">Benefícios reais para você parar de sofrer com tecnologia.</p>
                </div>
                <div class="specs-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin-top: 3rem;">
                    ${specsHtml}
                </div>
                ${extraSectionHtml}
                <div class="seguranca-box">
                    <h2 class="section-title">Solução Rápida e <b>Garantida</b></h2>
                    <p class="seguranca-txt" style="font-size: 1.1rem; max-width: 850px; margin: 0 auto 3rem;">Atendemos centenas de clientes de forma totalmente remota. Entre em contato pelo WhatsApp e nossa equipe analisará o seu caso imediatamente.</p>
                    <a href="https://wa.me/5521970707616?text=${encodeURIComponent(waMsg)}" class="button button-whatsapp"><i class="fa-brands fa-whatsapp"></i> Fale com um consultor</a>
                </div>
            </div>
        </section>
    </main>
    `;
    
    const finalHtml = preMain + newMain + postFooter;
    fs.writeFileSync(filename, finalHtml, 'utf8');
    console.log(`Created ${filename}`);
}


// PAGE 1
createPage(
    'diagnostico-remoto-pc.html',
    'Diagnóstico Remoto',
    'Solução Imediata',
    'Diagnóstico Remoto <b>Completo para PC e Notebook</b>',
    'Lentidão extrema, travamentos constantes ou tela azul? Localizamos o problema exato do seu computador à distância sem que você precise levá-lo numa assistência.',
    'Olá! Preciso de um diagnóstico remoto para meu computador.',
    'fa-solid fa-laptop-medical',
    [
        { icon: 'fa-solid fa-magnifying-glass-chart', title: 'Rastreio de Hardware', desc: 'Verificação da saúde térmica e vida útil do seu SSD, HD e Placa-Mãe via software.' },
        { icon: 'fa-solid fa-eye-slash', title: 'Processos Ocultos', desc: 'Desativamos sistemas invisíveis que rodam em segundo plano engasgando o Windows.' },
        { icon: 'fa-solid fa-file-shield', title: 'Segurança Total', desc: 'O acesso remoto é transparente, você acompanha tudo pela tela sem riscos de perda de dados.' }
    ]
);

// PAGE 2
createPage(
    'otimizacao-windows.html',
    'Otimização de Windows',
    'Performance Máxima',
    'Suporte e <b>Otimização Avançada do Windows</b>',
    'Computador lento após atualizações? Fazemos uma limpeza profunda, correção de registro e desativação de processos inúteis para fazer seu Windows voar de novo.',
    'Olá! Quero otimizar o Windows do meu computador para ele ficar mais rápido.',
    'fa-brands fa-windows',
    [
        { icon: 'fa-solid fa-broom', title: 'Limpeza de Disco Avançada', desc: 'Remoção de caches pesados, arquivos temporários do Windows Update e lixo digital.' },
        { icon: 'fa-solid fa-bolt', title: 'Debloat Completo', desc: 'Desinstalação forçada de aplicativos de fábrica (bloatwares) que vêm no seu PC e nunca são usados.' },
        { icon: 'fa-solid fa-microchip', title: 'Correção de Drivers', desc: 'Reinstalação limpa dos drivers problemáticos que causam tela azul ou falha de áudio/vídeo.' }
    ]
);

// PAGE 3
createPage(
    'configuracao-impressoras.html',
    'Configuração de Impressoras',
    'Imprima Sem Estresse',
    'Instalação e Correção de <b>Impressoras Wi-Fi</b>',
    'A impressora parou de imprimir do nada ou perdeu conexão com a rede? Resolvemos erros de fila de impressão, problemas de driver e configuramos sua impressora na rede Wi-Fi via acesso remoto.',
    'Olá! Minha impressora não está funcionando e preciso de ajuda remota.',
    'fa-solid fa-print',
    [
        { icon: 'fa-solid fa-wifi', title: 'Conexão Wi-Fi Roteador', desc: 'Ajudamos a vincular impressoras HP, Epson, Brother e Canon diretamente na sua rede sem fio nova.' },
        { icon: 'fa-solid fa-file-circle-xmark', title: 'Fila Travada', desc: 'Destravamos o spooler de impressão do Windows quando os documentos não apagam nem imprimem.' },
        { icon: 'fa-solid fa-download', title: 'Drivers Oficiais', desc: 'Instalamos apenas pacotes originais diretamente do fabricante, evitando softwares secundários indesejados.' }
    ]
);

// PAGE 4
createPage(
    'remocao-de-virus.html',
    'Remoção de Vírus',
    'Segurança Digital',
    'Remoção de <b>Vírus e Malwares Invasivos</b>',
    'Navegador abrindo sozinho? Propagandas infinitas ou suspeita de invasão? Interrompemos o ataque e fazemos uma faxina digital rigorosa sem precisar formatar sua máquina.',
    'Olá! Acho que estou com vírus no meu computador e preciso de remoção urgente.',
    'fa-solid fa-shield-virus',
    [
        { icon: 'fa-solid fa-ban', title: 'Fim das Propagandas', desc: 'Removemos Adwares que abrem abas sozinhas no Google Chrome e Edge com anúncios indesejados.' },
        { icon: 'fa-solid fa-user-secret', title: 'Bloqueio de Invasores', desc: 'Verificação profunda contra spywares e trojans que tentam roubar senhas do navegador.' },
        { icon: 'fa-solid fa-shield-halved', title: 'Proteção Definitiva', desc: 'Ajustamos as políticas do Windows Defender e instalamos vacinas de segurança no sistema.' }
    ]
);

// PAGE 5
createPage(
    'assistencia-pessoal-ti.html',
    'Assistência Pessoal',
    'Ensino na Prática',
    'Assistência <b>Pessoal em TI</b>',
    'Tem dificuldade para instalar um certificado, usar um portal do governo ou configurar um sistema de notas (NFC-e)? Um especialista assume sua tela e resolve com você ao vivo.',
    'Olá! Preciso de assistência pessoal na tela do meu computador para resolver algumas pendências.',
    'fa-solid fa-chalkboard-user',
    [
        { icon: 'fa-solid fa-hand-holding-heart', title: 'Atendimento Paciente', desc: 'Sabemos que tecnologia pode ser frustrante. Acompanhamos cada clique no seu tempo, com respeito.' },
        { icon: 'fa-solid fa-file-invoice-dollar', title: 'Emissão de Notas', desc: 'Ajudamos na primeira configuração de emissores de NF-e, certificados A1 e assinadores digitais.' },
        { icon: 'fa-solid fa-building-columns', title: 'Portais Governamentais', desc: 'Destravamos problemas de acesso em sistemas como GOV.BR, Detran, Prefeitura e Bancos.' }
    ]
);
