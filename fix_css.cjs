const fs = require('fs');

let cssContent = fs.readFileSync('style.css'); // Read as buffer to handle mixed encodings
let cssString = cssContent.toString('utf8');

// Find where the corrupted text or my injected text started and slice it off
const fixIndex = cssString.indexOf('/* FIX:');
if (fixIndex !== -1) {
    cssString = cssString.substring(0, fixIndex);
}
// Also check for the corrupted UTF-16 string pattern if indexOf failed
const corruptedIndex = cssString.indexOf('\0/\0*\0 \0F\0I\0X\0:'); // very rough guess
if (corruptedIndex !== -1) {
    cssString = cssString.substring(0, corruptedIndex);
}

// Clean up trailing nulls or newlines
cssString = cssString.replace(/\0/g, '').trimRight();

const newCssBlock = `\n
/* FIX: Force Mobile Dropdowns and Restore Tech Border */
@media screen and (max-width: 968px) {
    /* Tech border effect on mobile menu */
    .nav_menu {
        border-left: 1px solid rgba(14, 165, 233, 0.4);
        box-shadow: -10px 0 30px rgba(14, 165, 233, 0.15) !important;
    }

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
    }
    
    /* O hover nativo buga no touch do mobile, entao desativamos. Usamos apenas a classe ativa via JS. */
    .nav_item.dropdown.active-dropdown .dropdown_menu, .dropdown.active-dropdown .dropdown_menu {
        max-height: 1000px;
        opacity: 1 !important;
        visibility: visible !important;
        padding-top: 1rem !important;
        padding-bottom: 1rem !important;
        margin-top: 0.5rem !important;
    }
}
`;

fs.writeFileSync('style.css', cssString + newCssBlock, 'utf8');
console.log('style.css restaurado e fixado com UTF-8!');
