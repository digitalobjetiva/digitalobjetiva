const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'curriculoclick.html');
let content = fs.readFileSync(filePath, 'utf8');

const newMain = `<main class="l-main">
        <!-- HERO AGRESSIVA -->
        <section class="section cv-hero" style="padding: 9rem 0 5rem; position: relative; overflow: hidden;">
            <div style="position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(14,165,233,0.05) 0%, transparent 60%); z-index: -1;"></div>
            <div class="bd-grid">
                <span class="section-subtitle" style="display: inline-block; background: rgba(14, 165, 233, 0.1); border: 1px solid var(--first-color); padding: 0.5rem 1.5rem; border-radius: 2rem; margin-bottom: 1.5rem; font-weight: 600; color: var(--first-color); letter-spacing: 1px; animation: pulse 2s infinite;">🔥 O SEGREDO DOS PROFISSIONAIS DE SUCESSO</span>
                <h1 style="font-size: clamp(2.5rem, 5vw, 4rem); line-height: 1.1; margin-bottom: 1.5rem; font-weight: 800;">
                    Seu currículo atual está sendo <br> <b style="color: #ef4444;">ignorado</b> pelos recrutadores?
                </h1>
                <p style="font-size: 1.2rem; color: var(--text-color); max-width: 800px; margin: 0 auto 3rem; line-height: 1.6;">
                    Destaque-se na multidão com o <b>CurrículoClick</b>. Transformamos sua trajetória em um site interativo, elegante e 100% otimizado para o celular do recrutador. Receba convites para entrevistas diretamente no seu WhatsApp!
                </p>
                
                <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-bottom: 3rem;">
                    <a href="#comprar" class="button" style="font-size: 1.1rem; padding: 1.2rem 2.5rem; border-radius: 0.8rem; box-shadow: 0 10px 20px rgba(14, 165, 233, 0.3); transform: scale(1.05);"><i class="fa-brands fa-whatsapp"></i> Garantir Meu Currículo Agora</a>
                    <a href="https://curriculoclick.vercel.app/" target="_blank" class="button button-ghost" style="font-size: 1.1rem; padding: 1.2rem 2.5rem; border-radius: 0.8rem;"><i class="fa-solid fa-eye"></i> Ver Exemplo ao Vivo</a>
                </div>

                <div class="image-display" style="max-width: 900px; margin: 0 auto; position: relative; border-radius: 1rem; overflow: hidden; box-shadow: 0 30px 60px rgba(0,0,0,0.6); border: 1px solid var(--glass-border);">
                    <img src="img/0d4301fb-275a-46c0-91c9-6fdb92d70bae.png" alt="Exemplo do CurrículoClick em funcionamento" loading="lazy" style="width: 100%; display: block;">
                </div>
            </div>
        </section>

        <!-- MOCKUP MOBILE & RECURSOS DETALHADOS -->
        <section class="section" style="background: rgba(255,255,255,0.02); border-top: 1px solid var(--premium-border); border-bottom: 1px solid var(--premium-border);">
            <div class="bd-grid">
                <div class="section-title_container center">
                    <h2 class="section-title">Design Moderno e <b>100% Organizado</b></h2>
                    <p class="section-description">Construído meticulosamente para a melhor experiência no celular. Cada detalhe foi pensado para valorizar o seu talento.</p>
                </div>
                
                <div style="display: flex; flex-wrap: wrap; gap: 3rem; align-items: center; justify-content: center; margin-top: 3rem;">
                    <!-- Phone Mockup -->
                    <div style="position: relative; width: 300px; height: 600px; border-radius: 2rem; border: 10px solid #1e293b; background: #0f172a; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7); flex-shrink: 0;">
                        <!-- Notch simulado -->
                        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 120px; height: 25px; background: #1e293b; border-bottom-left-radius: 1rem; border-bottom-right-radius: 1rem; z-index: 10;"></div>
                        <img src="img/curriculoclick_mobile.jpg" alt="Mockup do CurrículoClick no celular" style="width: 100%; height: 100%; object-fit: cover; display: block;">
                    </div>
                    
                    <!-- Lista de Features -->
                    <div style="max-width: 500px;">
                        <ul style="list-style: none; padding: 0; display: grid; gap: 2rem;">
                            <li style="display: flex; gap: 1rem;">
                                <div style="font-size: 1.5rem; color: var(--first-color); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: rgba(14,165,233,0.1); border-radius: 0.5rem; flex-shrink: 0;"><i class="fa-solid fa-layer-group"></i></div>
                                <div>
                                    <h3 style="color: var(--title-color); margin-bottom: 0.5rem; font-size: 1.1rem;">Conteúdo Organizado</h3>
                                    <p style="color: var(--text-color); font-size: 0.95rem;">Suas experiências, formação, informações de contato e redes sociais apresentados em seções limpas, fáceis de ler e que guiam o recrutador perfeitamente pelo seu perfil.</p>
                                </div>
                            </li>
                            <li style="display: flex; gap: 1rem;">
                                <div style="font-size: 1.5rem; color: #a855f7; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: rgba(168,85,247,0.1); border-radius: 0.5rem; flex-shrink: 0;"><i class="fa-solid fa-palette"></i></div>
                                <div>
                                    <h3 style="color: var(--title-color); margin-bottom: 0.5rem; font-size: 1.1rem;">Modo Claro/Escuro & Paleta de Cores</h3>
                                    <p style="color: var(--text-color); font-size: 0.95rem;">Com 2 botões no topo, o usuário altera o visual instantaneamente. O currículo suporta 24 paletas de cores diferentes, garantindo que o seu design seja único.</p>
                                </div>
                            </li>
                            <li style="display: flex; gap: 1rem;">
                                <div style="font-size: 1.5rem; color: #25D366; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: rgba(37,211,102,0.1); border-radius: 0.5rem; flex-shrink: 0;"><i class="fa-brands fa-whatsapp"></i></div>
                                <div>
                                    <h3 style="color: var(--title-color); margin-bottom: 0.5rem; font-size: 1.1rem;">WhatsApp com Saudação Exclusiva</h3>
                                    <p style="color: var(--text-color); font-size: 0.95rem;">Botão flutuante na tela onde você pode configurar a saudação prévia (ex: "Olá! Vi seu currículo online e gostaria de marcar uma entrevista").</p>
                                </div>
                            </li>
                            <li style="display: flex; gap: 1rem;">
                                <div style="font-size: 1.5rem; color: #eab308; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: rgba(234,179,8,0.1); border-radius: 0.5rem; flex-shrink: 0;"><i class="fa-solid fa-file-pdf"></i></div>
                                <div>
                                    <h3 style="color: var(--title-color); margin-bottom: 0.5rem; font-size: 1.1rem;">Impressão PDF Inteligente</h3>
                                    <p style="color: var(--text-color); font-size: 0.95rem;">Clique em Baixar. O PDF gerado respeita a paleta de cores que você selecionou e você ainda escolhe se quer Ocultar ou Mostrar a foto no arquivo final!</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- A DOR VS SOLUÇÃO -->
        <section class="section">
            <div class="bd-grid">
                <div class="section-title_container center">
                    <h2 class="section-title">O Fim do PDF <b>Chato e Genérico</b></h2>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 3rem;">
                    <div style="background: rgba(239, 68, 68, 0.05); border: 1px solid rgba(239, 68, 68, 0.2); padding: 2rem; border-radius: 1rem;">
                        <h3 style="color: #ef4444; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fa-solid fa-xmark"></i> Currículo Tradicional</h3>
                        <ul style="list-style: none; padding: 0; display: grid; gap: 1rem; color: var(--text-color);">
                            <li><i class="fa-solid fa-minus" style="color: #ef4444; margin-right: 10px;"></i> Arquivos pesados que demoram a abrir</li>
                            <li><i class="fa-solid fa-minus" style="color: #ef4444; margin-right: 10px;"></i> Desformata a leitura no celular</li>
                            <li><i class="fa-solid fa-minus" style="color: #ef4444; margin-right: 10px;"></i> O RH precisa digitar seu telefone para ligar</li>
                        </ul>
                    </div>
                    
                    <div class="premium-card" style="border-color: var(--first-color); position: relative;">
                        <div style="position: absolute; top: -15px; right: 20px; background: var(--first-color); color: white; padding: 0.3rem 1rem; border-radius: 2rem; font-size: 0.8rem; font-weight: bold;">A Escolha Certa</div>
                        <h3 style="color: var(--first-color); margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fa-solid fa-check-double"></i> CurrículoClick</h3>
                        <ul style="list-style: none; padding: 0; display: grid; gap: 1rem; color: var(--text-color);">
                            <li><i class="fa-solid fa-check" style="color: var(--first-color); margin-right: 10px;"></i> Link instantâneo (abre em 1 segundo)</li>
                            <li><i class="fa-solid fa-check" style="color: var(--first-color); margin-right: 10px;"></i> Layout premium 100% otimizado para mobile</li>
                            <li><i class="fa-solid fa-check" style="color: var(--first-color); margin-right: 10px;"></i> Botão clicável para chamar você no WhatsApp</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- DEPOIMENTOS / PROVA SOCIAL -->
        <section class="section" style="background: rgba(14, 165, 233, 0.03);">
            <div class="bd-grid">
                <div class="section-title_container center">
                    <h2 class="section-title">Quem usa, <b>Recomenda</b></h2>
                    <p class="section-description">Profissionais já modernizaram suas carreiras e aumentaram suas taxas de resposta nas entrevistas.</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 3rem;">
                    <!-- Review 1 -->
                    <div class="premium-card">
                        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem;">
                            <div style="width: 50px; height: 50px; background: var(--container-color); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; color: var(--first-color); border: 1px solid var(--glass-border);"><i class="fa-solid fa-user"></i></div>
                            <div>
                                <h4 style="margin: 0; color: var(--title-color);">Mariana Silva</h4>
                                <div style="color: #fbbf24; font-size: 0.8rem;"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                            </div>
                        </div>
                        <p style="font-style: italic; color: var(--text-color);">"Eu estava há meses enviando currículos em PDF e não tinha retorno. Na primeira semana usando o Link do CurrículoClick, fui chamada para 3 entrevistas! O design escuro chamou muita atenção."</p>
                    </div>
                    <!-- Review 2 -->
                    <div class="premium-card">
                        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem;">
                            <div style="width: 50px; height: 50px; background: var(--container-color); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; color: var(--first-color); border: 1px solid var(--glass-border);"><i class="fa-solid fa-user-tie"></i></div>
                            <div>
                                <h4 style="margin: 0; color: var(--title-color);">Carlos Mendes</h4>
                                <div style="color: #fbbf24; font-size: 0.8rem;"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                            </div>
                        </div>
                        <p style="font-style: italic; color: var(--text-color);">"Coloquei o link na bio do meu LinkedIn. Um recrutador clicou, gostou da organização em formato de site e me chamou direto no botão do WhatsApp. Muito prático e profissional."</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- OFERTA IRRECUSÁVEL (CTA) -->
        <section class="section" id="comprar">
            <div class="bd-grid">
                <div style="max-width: 800px; margin: 0 auto; background: var(--container-color); border: 2px solid var(--first-color); border-radius: 1.5rem; padding: 4rem 2rem; text-align: center; box-shadow: 0 20px 40px rgba(14,165,233,0.15); position: relative; overflow: hidden;">
                    <div style="position: absolute; top: 0; left: 0; width: 100%; height: 5px; background: linear-gradient(90deg, var(--first-color), #a855f7);"></div>
                    <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--title-color);">Dê o próximo passo na sua Carreira</h2>
                    <p style="color: var(--text-color); font-size: 1.1rem; margin-bottom: 3rem;">Tenha hoje mesmo o seu site currículo no ar e seja visto como um profissional acima da média.</p>
                    
                    <div style="display: flex; justify-content: center; align-items: baseline; gap: 1rem; margin-bottom: 1rem;">
                        <span style="font-size: 1.5rem; color: var(--text-color); text-decoration: line-through; opacity: 0.6;">De R$ 149,90</span>
                        <span style="font-size: 4rem; font-weight: 800; color: var(--title-color); line-height: 1;">R$ 49,90</span>
                    </div>
                    <p style="color: var(--first-color); font-weight: bold; margin-bottom: 3rem; font-size: 1.2rem;">Pagamento Único. Sem mensalidades!</p>
                    
                    <ul style="list-style: none; padding: 0; text-align: left; max-width: 400px; margin: 0 auto 3rem; display: grid; gap: 1rem;">
                        <li><i class="fa-solid fa-check" style="color: #25D366; margin-right: 10px;"></i> Criação e Setup Completo do Site</li>
                        <li><i class="fa-solid fa-check" style="color: #25D366; margin-right: 10px;"></i> Escolha do Link Exclusivo</li>
                        <li><i class="fa-solid fa-check" style="color: #25D366; margin-right: 10px;"></i> Configuração do Botão WhatsApp</li>
                        <li><i class="fa-solid fa-check" style="color: #25D366; margin-right: 10px;"></i> Entrega em até 24 Horas</li>
                        <li><i class="fa-solid fa-check" style="color: #25D366; margin-right: 10px;"></i> Suporte Pessoal e Direto</li>
                    </ul>
                    
                    <a href="https://wa.me/5521970707616?text=Quero%20contratar%20o%20CurriculoClick%20por%2049,90" target="_blank" class="button" style="width: 100%; max-width: 400px; padding: 1.5rem; font-size: 1.2rem; border-radius: 1rem; box-shadow: 0 10px 20px rgba(37, 211, 102, 0.3); background-color: #25D366; border-color: #25D366; transform: scale(1.05);">
                        <i class="fa-brands fa-whatsapp"></i> CONTRATAR AGORA NO WHATSAPP
                    </a>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section class="section" id="faq">
            <div class="bd-grid">
                <div class="section-title_container center">
                    <h2 class="section-title">Dúvidas <b>Frequentes</b></h2>
                </div>
                <div class="accordion-container">
                    <details class="accordion-header-box faq-item">
                        <summary class="accordion-title">Quanto tempo demora para ficar pronto? <i class="text-first-color fa-solid fa-chevron-down"></i></summary>
                        <p class="accordion-content-text">Geralmente o seu site currículo fica pronto e online no mesmo dia (ou em poucas horas) após o envio dos seus dados via WhatsApp.</p>
                    </details>
                    <details class="accordion-header-box faq-item">
                        <summary class="accordion-title">Como eu faço para atualizar informações no futuro? <i class="text-first-color fa-solid fa-chevron-down"></i></summary>
                        <p class="accordion-content-text">Sempre que você fizer um novo curso ou mudar de emprego, basta enviar uma mensagem no nosso suporte. Nós atualizamos os dados para você rapidamente e o seu link continua o mesmo.</p>
                    </details>
                    <details class="accordion-header-box faq-item">
                        <summary class="accordion-title">Existe alguma mensalidade? <i class="text-first-color fa-solid fa-chevron-down"></i></summary>
                        <p class="accordion-content-text">Não! Você paga apenas o valor único de R$ 49,90 pela criação e estruturação. Não cobraremos taxas mensais para manter seu link no ar.</p>
                    </details>
                </div>
            </div>
        </section>
    </main>`;

const regex = /<main class="l-main">[\s\S]*?<\/main>/i;
content = content.replace(regex, newMain);
fs.writeFileSync(filePath, content, 'utf8');
console.log('CurrículoClick atualizado com mockup e recursos avançados.');
