const fs = require('fs');

let html = fs.readFileSync('suporte-tecnico-remoto.html', 'utf8');

const targetStr = `<a href="https://wa.me/5521970707616?text=Olá!%20Preciso%20de%20uma%20ajuda/aula%20para%20usar%20um%20sistema/programa%20complexo." target="_blank" rel="noopener" class="link-btn">Solicitar um especialista</a>`;
const replacement = `<a href="assistencia-pessoal-ti.html" class="link-btn">Ver detalhes</a>`;

if (html.includes(targetStr)) {
    html = html.replace(targetStr, replacement);
    fs.writeFileSync('suporte-tecnico-remoto.html', html, 'utf8');
    console.log('Fixed link in suporte-tecnico-remoto.html');
} else {
    console.log('Target string not found in suporte-tecnico-remoto.html');
}
