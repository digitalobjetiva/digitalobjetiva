const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'curriculoclick.html');
let content = fs.readFileSync(filePath, 'utf8');

const oldBlock = `<div class="image-display" style="margin-top: 3rem; text-align: center;">
                    <img src="img/imagem1.png" alt="Variedade de Modelos de Currículo Profissional 2026" loading="lazy" style="width: 100%; border-radius: 1rem;">
                </div>`;

const newBlock = `
                <!-- ESTILOS DE ANIMAÇÃO PARA OS ÍCONES FLUTUANTES -->
                <style>
                    @keyframes float {
                        0% { transform: translateY(0px) rotate(0deg); }
                        50% { transform: translateY(-20px) rotate(5deg); }
                        100% { transform: translateY(0px) rotate(0deg); }
                    }
                    @keyframes floatReverse {
                        0% { transform: translateY(0px) rotate(0deg); }
                        50% { transform: translateY(15px) rotate(-5deg); }
                        100% { transform: translateY(0px) rotate(0deg); }
                    }
                    .floating-icon {
                        position: absolute;
                        width: 60px;
                        height: 60px;
                        background: var(--container-color);
                        border: 1px solid var(--glass-border);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 1.5rem;
                        box-shadow: 0 15px 30px rgba(0,0,0,0.3);
                        z-index: 20;
                    }
                    .laptop-mockup-wrapper {
                        position: relative;
                        max-width: 900px;
                        margin: 4rem auto 2rem;
                        padding: 0 2rem;
                    }
                    .laptop-screen {
                        background: #000;
                        border: 15px solid #222;
                        border-radius: 1rem 1rem 0 0;
                        position: relative;
                        box-shadow: inset 0 0 10px rgba(255,255,255,0.1);
                        overflow: hidden;
                        z-index: 10;
                        aspect-ratio: 16/9;
                    }
                    .laptop-base {
                        width: 106%;
                        height: 20px;
                        background: linear-gradient(to bottom, #d4d4d8 0%, #9ca3af 100%);
                        margin-left: -3%;
                        border-radius: 0 0 1rem 1rem;
                        position: relative;
                        z-index: 11;
                        box-shadow: 0 20px 30px rgba(0,0,0,0.5);
                    }
                    .laptop-base::before {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: 50%;
                        transform: translateX(-50%);
                        width: 15%;
                        height: 5px;
                        background: #6b7280;
                        border-bottom-left-radius: 10px;
                        border-bottom-right-radius: 10px;
                    }
                </style>

                <div class="laptop-mockup-wrapper">
                    <!-- Ícones Flutuantes -->
                    <div class="floating-icon" style="top: -20px; left: -10px; color: #ef4444; animation: float 4s ease-in-out infinite;"><i class="fa-solid fa-file-pdf"></i></div>
                    <div class="floating-icon" style="top: 30%; right: -30px; color: #25D366; animation: floatReverse 5s ease-in-out infinite;"><i class="fa-brands fa-whatsapp"></i></div>
                    <div class="floating-icon" style="bottom: 20%; left: -40px; color: #0ea5e9; animation: float 6s ease-in-out infinite;"><i class="fa-solid fa-link"></i></div>
                    <div class="floating-icon" style="top: -10px; right: 20px; color: #a855f7; animation: floatReverse 4.5s ease-in-out infinite;"><i class="fa-solid fa-palette"></i></div>
                    
                    <div class="laptop-screen">
                        <!-- Câmera do notebook -->
                        <div style="position: absolute; top: 5px; left: 50%; transform: translateX(-50%); width: 6px; height: 6px; background: #333; border-radius: 50%; border: 1px solid #111;"></div>
                        <img src="img/imagem1.png" alt="Versão Desktop do CurrículoClick" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; display: block;">
                    </div>
                    <div class="laptop-base"></div>
                </div>
`;

// O replace não vai pegar exatamente por causa da indentação e espaços. Vamos usar Regex com captura mais flexível, ou apenas uma string limpa.
const regex = /<div class="image-display" style="margin-top: 3rem; text-align: center;">\s*<img src="img\/imagem1\.png" alt="Variedade de Modelos de Currículo Profissional 2026"[^>]*>\s*<\/div>/i;

content = content.replace(regex, newBlock);
fs.writeFileSync(filePath, content, 'utf8');
console.log('Mockup de notebook e animações inseridos!');
