const fs = require('fs');
let html = fs.readFileSync('suporte-tecnico-remoto.html', 'utf8');

const targetStrRegex = /<p[^>]*>\s*<i class="fa-solid fa-user-check"><\/i>\s*Atendimento realizado por especialistas via AnyDesk ou TeamViewer\.\s*<\/p>/;
const replaceStr = `<p style="font-size: 0.85rem; margin-top: 1.5rem; color: var(--text-color); opacity: 0.8;">
                    <i class="fa-solid fa-clock"></i> Sessão de até 1 hora (inclui diagnóstico e solução completa).
                </p>
                <p style="font-size: 0.85rem; margin-top: 0.5rem; color: var(--text-color); opacity: 0.8;">
                    <i class="fa-solid fa-user-check"></i> Atendimento realizado por especialistas via AnyDesk ou TeamViewer.
                </p>`;

if (targetStrRegex.test(html)) {
    html = html.replace(targetStrRegex, replaceStr);
    fs.writeFileSync('suporte-tecnico-remoto.html', html, 'utf8');
    console.log('Fixed suporte-tecnico-remoto.html with regex');
} else {
    console.log('Target string regex not found in suporte-tecnico-remoto.html');
}
