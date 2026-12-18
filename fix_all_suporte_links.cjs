const fs = require('fs');

let html = fs.readFileSync('suporte-tecnico-remoto.html', 'utf8');

const replacements = [
    {
        target: /<a href="https:\/\/wa\.me\/5521970707616\?text=Ol%C3%A1!%20Meu%20computador%20est%C3%A1%20com%20problemas%20e%20preciso%20de%20um%20diagn%C3%B3stico%20remoto." target="_blank" rel="noopener" class="link-btn">Agendar um diagnóstico<\/a>/g,
        replace: '<a href="diagnostico-remoto-pc.html" class="link-btn">Ver detalhes</a>'
    },
    {
        target: /<a href="https:\/\/wa\.me\/5521970707616\?text=Olá!%20Meu%20computador%20está%20com%20problemas%20e%20preciso%20de%20um%20diagnóstico%20remoto." target="_blank" rel="noopener" class="link-btn">Agendar um diagnóstico<\/a>/g,
        replace: '<a href="diagnostico-remoto-pc.html" class="link-btn">Ver detalhes</a>'
    },
    {
        target: /<a href="https:\/\/wa\.me\/5521970707616\?text=Olá!%20Preciso%20corrigir%20bugs%20e%20otimizar%20o%20Windows%20do%20meu%20PC." target="_blank" rel="noopener" class="link-btn">Recuperar velocidade do PC<\/a>/g,
        replace: '<a href="otimizacao-windows.html" class="link-btn">Ver detalhes</a>'
    },
    {
        target: /<a href="https:\/\/wa\.me\/5521970707616\?text=Olá!%20Quero%20otimizar%20meu%20PC%20Gamer\/Placa%20de%20Vídeo." target="_blank" rel="noopener" class="link-btn">Extrair máximo de FPS<\/a>/g,
        replace: '<a href="otimizacao-gamer.html" class="link-btn">Ver detalhes</a>'
    },
    {
        target: /<a href="https:\/\/wa\.me\/5521970707616\?text=Olá!%20Sou%20advogado%20e%20preciso%20de%20ajuda%20com%20PJe\/Token\/Java." target="_blank" rel="noopener" class="link-btn">Destravar PJe agora<\/a>/g,
        replace: '<a href="suporte-pje-advogados.html" class="link-btn">Ver detalhes</a>'
    },
    {
        target: /<a href="https:\/\/wa\.me\/5521970707616\?text=Olá!%20Minha%20impressora%20parou%20de%20funcionar\/conectar.%20Preciso%20de%20suporte." target="_blank" rel="noopener" class="link-btn">Configurar minha impressora<\/a>/g,
        replace: '<a href="configuracao-impressoras.html" class="link-btn">Ver detalhes</a>'
    },
    {
        target: /<a href="https:\/\/wa\.me\/5521970707616\?text=Olá!%20Acho%20que%20meu%20computador%20está%20com%20vírus.%20Preciso%20de%20uma%20varredura." target="_blank" rel="noopener" class="link-btn">Limpar sistema agora<\/a>/g,
        replace: '<a href="remocao-de-virus.html" class="link-btn">Ver detalhes</a>'
    },
    {
        target: /<a href="https:\/\/wa\.me\/5521970707616\?text=Olá!%20Preciso%20de%20uma%20ajuda\/aula%20para%20usar%20um%20sistema\/programa%20complexo." target="_blank" rel="noopener" class="link-btn">Solicitar um especialista<\/a>/g,
        replace: '<a href="assistencia-pessoal-ti.html" class="link-btn">Ver detalhes</a>'
    }
];

let changed = false;
replacements.forEach(r => {
    if (r.target.test(html)) {
        html = html.replace(r.target, r.replace);
        changed = true;
    }
});

if (changed) {
    fs.writeFileSync('suporte-tecnico-remoto.html', html, 'utf8');
    console.log('Fixed ALL links in suporte-tecnico-remoto.html');
} else {
    console.log('No links matched to fix.');
}
