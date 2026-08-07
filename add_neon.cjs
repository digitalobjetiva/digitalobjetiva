const fs = require('fs');

let cssContent = fs.readFileSync('style.css'); 
let cssString = cssContent.toString('utf8');

const fixIndex = cssString.indexOf('/* FIX: Force Mobile Dropdowns');
if (fixIndex !== -1) {
    cssString = cssString.substring(0, fixIndex);
}
cssString = cssString.replace(/\0/g, '').trimRight();

const newCssBlock = `\n
/* FIX: Force Mobile Dropdowns and Restore Tech Border */
@media screen and (max-width: 968px) {
    /* Disable hover opening on mobile to prevent sticky touch states */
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
    
    /* O hover nativo buga no touch do mobile, entao desativamos. Usamos apenas a classe ativa via JS. */
    .nav_item.dropdown.active-dropdown .dropdown_menu, .dropdown.active-dropdown .dropdown_menu {
        max-height: 1000px;
        opacity: 1 !important;
        visibility: visible !important;
        padding-top: 1rem !important;
        padding-bottom: 1rem !important;
        margin-top: 0.5rem !important;
        /* Efeito de Luz Azul (Neon) na Caixa do Submenu */
        background: rgba(11, 18, 32, 0.95) !important;
        border: 1px solid rgba(14, 165, 233, 0.4) !important;
        border-radius: 12px !important;
        box-shadow: 0 0 20px rgba(14, 165, 233, 0.15) !important;
    }
}
`;

fs.writeFileSync('style.css', cssString + newCssBlock, 'utf8');
console.log('style.css atualizado com efeito de luz azul no submenu mobile!');
