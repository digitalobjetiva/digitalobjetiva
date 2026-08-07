const fs = require('fs');

let cssContent = fs.readFileSync('style.css', 'utf8');

const fixIndex = cssContent.indexOf('/* FIX: Force Mobile Dropdowns');
if (fixIndex !== -1) {
    cssContent = cssContent.substring(0, fixIndex);
}
cssContent = cssContent.replace(/\0/g, '').trimRight();

const newCssBlock = `\n
/* FIX: Force Mobile Dropdowns and Animated Tech Border */
@media screen and (max-width: 968px) {
    .dropdown_menu, .nav_item.dropdown .dropdown_menu {
        position: static !important;
        transform: none !important;
        width: 100% !important;
        max-height: 0;
        opacity: 0 !important;
        visibility: hidden !important;
        overflow: hidden;
        transition: max-height 0.4s ease, opacity 0.3s ease, margin 0.3s ease;
        margin-top: 0 !important;
        padding-top: 0 !important;
        padding-bottom: 0 !important;
        box-sizing: border-box;
        border: none;
        box-shadow: none;
    }
    
    .nav_item.dropdown.active-dropdown .dropdown_menu, .dropdown.active-dropdown .dropdown_menu {
        position: relative !important;
        max-height: 1000px;
        opacity: 1 !important;
        visibility: visible !important;
        padding-top: 1rem !important;
        padding-bottom: 1rem !important;
        margin-top: 0.5rem !important;
        border-radius: 12px;
        /* Remover fundo direto e borda fixa para dar espaco ao pseudo-elemento */
        background: transparent !important;
        border: none !important;
        box-shadow: 0 0 20px rgba(14, 165, 233, 0.15);
    }
    
    /* Elemento giratorio (Luz neon) */
    .nav_item.dropdown.active-dropdown .dropdown_menu::before, .dropdown.active-dropdown .dropdown_menu::before {
        content: '';
        position: absolute;
        top: 50%; left: 50%;
        width: 150%; height: 200%;
        background: conic-gradient(transparent, transparent, transparent, rgba(14, 165, 233, 1));
        transform: translate(-50%, -50%) rotate(0deg);
        animation: neon-spin 1.5s linear infinite;
        z-index: -2;
    }
    
    /* Fundo escuro interno cobrindo o meio do giratorio, sobrando so as bordas */
    .nav_item.dropdown.active-dropdown .dropdown_menu::after, .dropdown.active-dropdown .dropdown_menu::after {
        content: '';
        position: absolute;
        top: 2px; left: 2px; right: 2px; bottom: 2px;
        background: rgba(11, 18, 32, 0.98);
        border-radius: 10px;
        z-index: -1;
    }
    
    /* Garantir que o texto dos links fiquem acima do fundo escuro */
    .nav_item.dropdown.active-dropdown .dropdown_menu > li {
        position: relative;
        z-index: 1;
    }
}

@keyframes neon-spin {
    0% { transform: translate(-50%, -50%) rotate(0deg); }
    100% { transform: translate(-50%, -50%) rotate(360deg); }
}
`;

fs.writeFileSync('style.css', cssContent + newCssBlock, 'utf8');
console.log('style.css atualizado com efeito cyberpunk giratorio!');
