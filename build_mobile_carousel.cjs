const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'curriculoclick.html');
let content = fs.readFileSync(filePath, 'utf8');

const regex = /<img src="img\/curriculoclick_mobile\.jpg" alt="Mockup do CurrículoClick no celular"[^>]*>/i;

const carouselHtml = `
                        <!-- Carousel CSS and Images -->
                        <div class="mobile-carousel" style="width: 100%; height: 100%; position: relative;">
                            <style>
                                .mobile-carousel img {
                                    position: absolute;
                                    top: 0; left: 0; width: 100%; height: 100%; object-fit: cover;
                                    opacity: 0;
                                    animation: mobileFadeInOut 24s infinite;
                                }
                                .mobile-carousel img:nth-child(2) { animation-delay: 0s; } /* original img as 1st in CSS due to style tag */
                                .mobile-carousel img:nth-child(3) { animation-delay: 4s; }
                                .mobile-carousel img:nth-child(4) { animation-delay: 8s; }
                                .mobile-carousel img:nth-child(5) { animation-delay: 12s; }
                                .mobile-carousel img:nth-child(6) { animation-delay: 16s; }
                                .mobile-carousel img:nth-child(7) { animation-delay: 20s; }
                                
                                @keyframes mobileFadeInOut {
                                    0% { opacity: 0; }
                                    5% { opacity: 1; }
                                    16.66% { opacity: 1; }
                                    21.66% { opacity: 0; }
                                    100% { opacity: 0; }
                                }
                            </style>
                            <img src="img/curriculoclick_mobile.jpg" alt="Mockup Tema Claro">
                            <img src="img/cv_mobile_1.jpg" alt="Mockup Tema Verde">
                            <img src="img/cv_mobile_2.jpg" alt="Mockup Modo Escuro">
                            <img src="img/cv_mobile_3.jpg" alt="Mockup Azul">
                            <img src="img/cv_mobile_4.jpg" alt="Mockup Rosa">
                            <img src="img/cv_mobile_5.jpg" alt="Mockup Whatsapp">
                        </div>`;

content = content.replace(regex, carouselHtml);
fs.writeFileSync(filePath, content, 'utf8');
console.log('Carrossel inserido no mockup de celular com sucesso!');
