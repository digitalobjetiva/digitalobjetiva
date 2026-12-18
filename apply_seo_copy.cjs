const fs = require('fs');

const pagesData = [
    {
        file: 'otimizacao-windows.html',
        h1: 'Otimização de PC: Deixe seu Computador Rápido Como no Primeiro Dia',
        prob: 'Sabe aquela demora para abrir o navegador, o travamento ao abrir o Word ou o computador que leva 5 minutos para ligar? Isso não é \'velhice\' do aparelho, é acúmulo de arquivos temporários, programas desnecessários e configurações erradas.',
        sol: 'Nós fazemos uma \'faxina digital\'. Ajustamos a inicialização do Windows, removemos softwares invisíveis que drenam a memória do seu PC e configuramos o sistema para priorizar o que você realmente usa.',
        dif: 'Não apenas limpamos, nós ensinamos. Ao final, te damos dicas de como manter o seu computador veloz por muito mais tempo.',
        ctaTitle: 'Seu computador está travando?',
        ctaBtn: 'Peça o diagnóstico agora pelo WhatsApp',
        review: 'O técnico removeu todo o lixo do meu PC e ele voltou a ligar em segundos. Recomendo muito!',
        price: '90.00',
        waMsg: 'Olá! Preciso otimizar meu computador, está muito lento.',
        serviceName: 'Otimização de PC e Windows'
    },
    {
        file: 'remocao-de-virus.html',
        h1: 'Limpeza de Vírus e Proteção: Remova Ameaças com Segurança',
        prob: 'Notou propagandas aparecendo sozinhas, lentidão estranha ou medo de que seus dados bancários não estejam seguros? Vírus modernos não exibem apenas janelas chatas; eles roubam desempenho e dados.',
        sol: 'Fazemos uma varredura completa. Localizamos e eliminamos malwares, spywares e programas indesejados. Mais do que remover o vírus, configuramos camadas de proteção para garantir que você não seja infectado novamente.',
        dif: 'Atendimento transparente. Você acompanha a varredura na tela e vê o que está sendo removido. Nada de caixas pretas.',
        ctaTitle: 'Computador agindo de forma estranha?',
        ctaBtn: 'Remova os vírus agora pelo WhatsApp',
        review: 'Achei que ia perder tudo com o vírus, mas eles limparam o PC inteiro na minha frente. Trabalho excelente!',
        price: '90.00',
        waMsg: 'Olá! Acho que estou com vírus no meu computador e preciso de limpeza.',
        serviceName: 'Remoção de Vírus e Limpeza de Malware'
    },
    {
        file: 'suporte-pje-advogados.html',
        h1: 'Suporte de TI para Advogados: Resolva Erros no PJe e Certificados',
        prob: 'O prazo está correndo, o PJe travou ou o certificado digital não é reconhecido? Nós sabemos que na advocacia, o tempo é o seu ativo mais valioso e tecnologia travando não pode ser um obstáculo.',
        sol: 'Resolvemos problemas de instalação de cadeias de certificados, erros de assinatura no PJe/e-SAJ, conflitos de drivers de tokens (A3) e leitores de cartão. Atendimento pronto, focado em colocar o sistema para funcionar em minutos.',
        dif: 'Suporte técnico que entende a urgência dos prazos processuais. Resolvemos o erro técnico para que você foque apenas no seu processo.',
        ctaTitle: 'Sistema do tribunal travou bem no prazo?',
        ctaBtn: 'Resolva seu erro no PJe pelo WhatsApp',
        review: 'O suporte resolveu meu problema com o PJe em 15 minutos. Conseguiram instalar o token no meio do meu plantão!',
        price: '100.00',
        waMsg: 'Olá! Sou advogado e estou com problemas no PJe/Certificado.',
        serviceName: 'Suporte Técnico para Advogados e PJe'
    },
    {
        file: 'diagnostico-remoto-pc.html',
        h1: 'Manutenção de Sistemas: Resolva Erros e Falhas de Programas',
        prob: 'Mensagens de erro ao abrir programas, sistemas que fecham sozinhos ou atualizações do Windows que falham? Esses erros podem impedir o uso de ferramentas essenciais de trabalho ou estudo.',
        sol: 'Diagnosticamos a origem da falha — seja um arquivo de sistema corrompido ou conflito de instalação. Corrigimos o registro do Windows e reinstalamos componentes necessários para garantir que tudo funcione com estabilidade.',
        dif: 'Sem formatação desnecessária. Tentamos reparar o que já está instalado para você não perder seus arquivos, configurações ou programas preferidos.',
        ctaTitle: 'Programas fechando sozinhos ou dando erro?',
        ctaBtn: 'Faça a manutenção agora pelo WhatsApp',
        review: 'Consertaram o erro chato do meu Windows sem formatar nada. Fiquei muito aliviado em não perder meus arquivos.',
        price: '90.00',
        waMsg: 'Olá! Estou recebendo telas de erro e falhas nos programas.',
        serviceName: 'Manutenção Remota de Sistemas e Programas'
    }
];

pagesData.forEach(data => {
    if (!fs.existsSync(data.file)) return;
    let html = fs.readFileSync(data.file, 'utf8');

    // 1. JSON-LD Schema Injection
    const schemaScript = `<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@type": "Service",
  "name": "${data.serviceName}",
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
  "description": "${data.prob.substring(0, 100)}...",
  "offers": {
    "@type": "Offer",
    "price": "${data.price}",
    "priceCurrency": "BRL"
  }
}
</script>
</head>`;
    html = html.replace('</head>', schemaScript);

    // 2. H1 Replacement
    const h1Regex = /<h1 style="[^"]*">.*?(?:<\/b>)?<\/h1>/;
    const newH1 = `<h1 style="font-size: var(--biggest-font-size); margin-bottom: 1.5rem; line-height: 1.2;">${data.h1.replace(':', ':<br><b>').replace(/(<\/?b>)?$/, '</b>')}</h1>`;
    html = html.replace(h1Regex, newH1);

    // 3. Hero Paragraph Replacement (Mesh with problem/solution)
    const pRegex = /<p style="max-width: 700px; margin: 0 auto 2\.5rem;">.*?<\/p>/;
    const newCopy = `<div style="max-width: 800px; margin: 0 auto 2.5rem; text-align: left; background: rgba(14, 165, 233, 0.05); padding: 1.5rem; border-radius: 1rem; border: 1px solid rgba(14, 165, 233, 0.2);">
                    <p style="margin-bottom: 1rem; color: var(--text-color); font-size: 0.95rem;"><strong><i class="fa-solid fa-triangle-exclamation" style="color: var(--first-color);"></i> O problema:</strong> ${data.prob}</p>
                    <p style="margin-bottom: 1rem; color: var(--text-color); font-size: 0.95rem;"><strong><i class="fa-solid fa-wand-magic-sparkles" style="color: #10b981;"></i> Sua solução:</strong> ${data.sol}</p>
                    <p style="color: var(--text-color); font-size: 0.95rem;"><strong><i class="fa-solid fa-star" style="color: #eab308;"></i> Diferencial:</strong> ${data.dif}</p>
                </div>`;
    html = html.replace(pRegex, newCopy);

    // 4. CTA Button Replacement
    const btnRegex = /<a href="https:\/\/wa\.me.*?class="button".*?>[\s\S]*?<\/a>/;
    const newBtn = `<div style="margin-bottom: 1rem;"><span style="font-weight: bold; font-size: 1.1rem; color: var(--title-color);">${data.ctaTitle}</span></div>
                <a href="https://wa.me/5521970707616?text=${encodeURIComponent(data.waMsg)}" class="button button-whatsapp" style="margin-bottom: 1rem;">
                    <i class="fa-brands fa-whatsapp"></i> ${data.ctaBtn}
                </a>`;
    html = html.replace(btnRegex, newBtn);

    // 5. Social Proof and Regional SEO
    const extraRegex = /<p style="font-size: 0\.85rem; margin-top: 0\.5rem; color: var\(--text-color\); opacity: 0\.8;">\s*<i class="fa-solid fa-user-check"><\/i> Atendimento realizado por especialistas via AnyDesk ou TeamViewer\.\s*<\/p>/;
    const newExtra = `<p style="font-size: 0.85rem; margin-top: 0.5rem; color: var(--text-color); opacity: 0.8;">
                    <i class="fa-solid fa-user-check"></i> Atendimento realizado por especialistas via AnyDesk ou TeamViewer.
                </p>
                <div style="margin-top: 3rem; background: rgba(255,255,255,0.03); padding: 1.5rem; border-radius: 1rem; border-left: 4px solid var(--first-color); text-align: left; display: inline-block; max-width: 600px;">
                    <p style="font-style: italic; margin-bottom: 0.8rem; color: var(--title-color);">"${data.review}"</p>
                    <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; font-weight: bold; color: var(--text-color);">
                        <div>
                            <i class="fa-solid fa-star" style="color: #eab308;"></i><i class="fa-solid fa-star" style="color: #eab308;"></i><i class="fa-solid fa-star" style="color: #eab308;"></i><i class="fa-solid fa-star" style="color: #eab308;"></i><i class="fa-solid fa-star" style="color: #eab308;"></i>
                        </div>
                        - Cliente Verificado
                    </div>
                </div>
                <p style="font-size: 0.85rem; margin-top: 3rem; color: var(--text-color); opacity: 0.8;">
                    <i class="fa-solid fa-location-dot" style="color: var(--first-color);"></i> Atendimento de suporte remoto para o <b>Rio de Janeiro (RJ)</b> e todo o Brasil com o padrão de qualidade Digital Objetiva.
                </p>`;
    html = html.replace(extraRegex, newExtra);

    fs.writeFileSync(data.file, html, 'utf8');
    console.log(`Updated ${data.file}`);
});
