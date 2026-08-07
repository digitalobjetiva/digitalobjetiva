const fs = require('fs');

const files = [
    { name: 'suporte-pje-advogados.html', price: '100,00' },
    { name: 'assistencia-pessoal-ti.html', price: '120,00' },
    { name: 'diagnostico-remoto-pc.html', price: '90,00' },
    { name: 'otimizacao-windows.html', price: '90,00' },
    { name: 'configuracao-impressoras.html', price: '90,00' },
    { name: 'remocao-de-virus.html', price: '90,00' }
];

files.forEach(file => {
    let content = fs.readFileSync(file.name, 'utf8');
    
    // Replace the price badge block
    const oldBadgeRegex = /<span class="price-badge">[\s\S]*?<\/span>/;
    const newBadge = `<span class="price-badge">
                        🛠️ Suporte por apenas <b>R$ ${file.price}</b> no Pix
                    </span>`;
    
    content = content.replace(oldBadgeRegex, newBadge);
    
    // Add the 1-hour notice below the Atendimento realizado... paragraph
    // Wait, let's just append it below the price badge div instead, or below the button
    const oldNoticeRegex = /<p style="font-size: 0\.85rem; margin-top: 1\.5rem; color: var\(--text-color\); opacity: 0\.8;">[\s\S]*?<\/p>/;
    const newNotice = `<p style="font-size: 0.85rem; margin-top: 1.5rem; color: var(--text-color); opacity: 0.8;">
                    <i class="fa-solid fa-clock"></i> Sessão de até 1 hora (inclui diagnóstico e solução completa).
                </p>
                <p style="font-size: 0.85rem; margin-top: 0.5rem; color: var(--text-color); opacity: 0.8;">
                    <i class="fa-solid fa-user-check"></i> Atendimento realizado por especialistas via AnyDesk ou TeamViewer.
                </p>`;
                
    content = content.replace(oldNoticeRegex, newNotice);
    
    fs.writeFileSync(file.name, content, 'utf8');
    console.log(`Updated ${file.name}`);
});
