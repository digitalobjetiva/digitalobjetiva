const fs = require('fs');

let html = fs.readFileSync('suporte-tecnico-remoto.html', 'utf8');

// The cards have `class="link-btn"` and specific text or are inside a specific card block.
// 1. Diagnóstico Geral
html = html.replace(
    /<a href="https:\/\/wa\.me\/[^"]*?" target="_blank" rel="noopener" class="link-btn">Agendar um diagnóstico<\/a>/g,
    '<a href="diagnostico-remoto-pc.html" class="link-btn">Ver detalhes</a>'
);

// 2. Otimização Windows
html = html.replace(
    /<a href="https:\/\/wa\.me\/[^"]*?" target="_blank" rel="noopener" class="link-btn">Recuperar velocidade do PC<\/a>/g,
    '<a href="otimizacao-windows.html" class="link-btn">Ver detalhes</a>'
);

// 3. Gamer
html = html.replace(
    /<a href="https:\/\/wa\.me\/[^"]*?" target="_blank" rel="noopener" class="link-btn">Extrair máximo de FPS<\/a>/g,
    '<a href="otimizacao-gamer.html" class="link-btn">Ver detalhes</a>'
);

// 4. Advogados
html = html.replace(
    /<a href="https:\/\/wa\.me\/[^"]*?" target="_blank" rel="noopener" class="link-btn">Destravar PJe agora<\/a>/g,
    '<a href="suporte-pje-advogados.html" class="link-btn">Ver detalhes</a>'
);

// 5. Impressoras
html = html.replace(
    /<a href="https:\/\/wa\.me\/[^"]*?" target="_blank" rel="noopener" class="link-btn">Configurar minha impressora<\/a>/g,
    '<a href="configuracao-impressoras.html" class="link-btn">Ver detalhes</a>'
);

// 6. Vírus
html = html.replace(
    /<a href="https:\/\/wa\.me\/[^"]*?" target="_blank" rel="noopener" class="link-btn">Limpar sistema agora<\/a>/g,
    '<a href="remocao-de-virus.html" class="link-btn">Ver detalhes</a>'
);

// 7. Assistência Pessoal
html = html.replace(
    /<a href="https:\/\/wa\.me\/[^"]*?" target="_blank" rel="noopener" class="link-btn">Contratar Especialista<\/a>/g,
    '<a href="assistencia-pessoal-ti.html" class="link-btn">Ver detalhes</a>'
);

// Also change the title text describing it goes directly to WhatsApp.
html = html.replace(
    '<p class="section-description">Opções específicas para cada problema. Clique no serviço desejado e fale diretamente com o técnico responsável no WhatsApp.</p>',
    '<p class="section-description">Opções específicas para cada problema. Selecione o serviço que melhor descreve a sua necessidade para ver mais detalhes.</p>'
);

fs.writeFileSync('suporte-tecnico-remoto.html', html, 'utf8');
console.log('Updated suporte-tecnico-remoto.html');
