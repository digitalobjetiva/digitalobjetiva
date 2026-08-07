const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Alt texts
html = html.replace('<img loading="lazy" src="Logo/logodo.png" alt="Digital Objetiva Logo na Costa Verde" style="height: 40px;">', '<img loading="lazy" src="Logo/logodo.png" alt="Logo da Digital Objetiva - Suporte de TI e Criação de Sites na Costa Verde" style="height: 40px;">');
html = html.replace('<img loading="lazy" src="Logo/logodo.png" alt="Digital Objetiva na Costa Verde">', '<img loading="lazy" src="Logo/logodo.png" alt="Digital Objetiva: Empresa de Suporte Remoto e Criação de Sites na Costa Verde">');
html = html.replace('alt="Modelo de Currículo Profissional Online - Curriculo Click na Costa Verde"', 'alt="Modelo de Currículo Profissional Online (CurrículoClick) - Digital Objetiva no Rio de Janeiro"');
html = html.replace('<img loading="lazy" src="img/imagem1.png" alt="Preview CurrículoClick na Costa Verde">', '<img loading="lazy" src="img/imagem1.png" alt="Demonstração do Currículo Profissional Online com Link Exclusivo">');
html = html.replace('<img loading="lazy" src="img/avatar-suporte.png" alt="Avatar Suporte Remoto Digital Objetiva na Costa Verde" class="suporte-main-image" style="width: 100%; height: auto; display: block;">', '<img loading="lazy" src="img/avatar-suporte.png" alt="Técnico de Suporte Remoto Especializado da Digital Objetiva" class="suporte-main-image" style="width: 100%; height: auto; display: block;">');
html = html.replace('<img loading="lazy" src="Logo/logodo.png" alt="Digital Objetiva Logo na Costa Verde">', '<img loading="lazy" src="Logo/logodo.png" alt="Digital Objetiva - Agência de Soluções Digitais e Suporte de TI">');

// 2. CTAs (Expressos)
html = html.replace('href="imposto-de-renda.html" class="link-btn">Ver detalhes</a>', 'href="imposto-de-renda.html" class="link-btn">Regularizar Meu IRPF</a>');
html = html.replace('href="documentacao-mei.html" class="link-btn">Ver detalhes</a>', 'href="documentacao-mei.html" class="link-btn">Resolver Meu MEI</a>');
html = html.replace('href="detran-veiculos.html" class="link-btn">Ver detalhes</a>', 'href="detran-veiculos.html" class="link-btn">Serviços do Detran</a>');
html = html.replace('href="segunda-via-contas.html" class="link-btn">Ver detalhes</a>', 'href="segunda-via-contas.html" class="link-btn">Emitir Minha 2ª Via</a>');
// Note: "Consultas & Mais" also has "Ver detalhes" pointing to "segunda-via-contas.html". This replace will only replace the FIRST occurrence (2a Via).
// I will replace the SECOND occurrence (Consultas) next.
html = html.replace('href="segunda-via-contas.html" class="link-btn">Ver detalhes</a>', 'href="consultas-cpf-serasa.html" class="link-btn">Realizar Consultas</a>');

// 3. Fix the specific links requested in THIS task
html = html.replace(/<a href="solucoes-empresas\.html" class="dropdown_item">([\s\S]*?)<i class="fa-solid fa-cogs"><\/i>([\s\S]*?)Sistemas & Automação/g, '<a href="sistemas-automacao.html" class="dropdown_item">$1<i class="fa-solid fa-robot"></i>$2Sistemas & Automação');

// Games and GPU link replacements (they both have 'href="manutencao-notebooks.html" class="link-btn">Ver Manutenções</a>')
html = html.replace('href="manutencao-notebooks.html" class="link-btn">Ver Manutenções</a>', 'href="manutencao-games-joysticks.html" class="link-btn">Consertar Meu Videogame</a>');
html = html.replace('href="manutencao-notebooks.html" class="link-btn">Ver Manutenções</a>', 'href="manutencao-placas-video.html" class="link-btn">Quero Orçar Reparo de GPU</a>');


// 4. Blog section
const blogSection = `
        <!-- Artigos e Dicas Section -->
        <section class="section artigos" id="artigos">
            <div class="bd-grid">
                <div class="section-title_container center">
                    <h2 class="section-title">Artigos e Soluções Frequentes</h2>
                    <p class="section-description">Respostas e guias para os problemas digitais mais comuns.</p>
                </div>
                <div class="artigos_grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 3rem;">
                    
                    <div class="premium-card" style="padding: 2rem; display: flex; flex-direction: column;">
                        <span style="font-size: 0.8rem; font-weight: 700; color: var(--first-color); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px;">Recuperação</span>
                        <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; color: var(--title-color);">Como recuperar a senha do GOV.BR quando tudo dá errado?</h3>
                        <p style="font-size: 0.95rem; color: var(--text-color); margin-bottom: 1.5rem; flex-grow: 1;">Perdeu acesso ao e-mail ou número de telefone antigo cadastrado no Gov.br? Veja o passo a passo para resolver.</p>
                        <a href="como-recuperar-senha-govbr.html" class="link-btn" style="align-self: flex-start; text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 0.5rem;">Ler o artigo <i class="fa-solid fa-arrow-right"></i></a>
                    </div>

                    <div class="premium-card" style="padding: 2rem; display: flex; flex-direction: column;">
                        <span style="font-size: 0.8rem; font-weight: 700; color: var(--first-color); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px;">Hardware</span>
                        <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; color: var(--title-color);">Por que meu Notebook ou PC trava nos jogos?</h3>
                        <p style="font-size: 0.95rem; color: var(--text-color); margin-bottom: 1.5rem; flex-grow: 1;">Entenda as principais causas (como thermal throttling) e como uma limpeza preventiva pode salvar suas gameplays.</p>
                        <a href="por-que-meu-notebook-trava-em-jogos.html" class="link-btn" style="align-self: flex-start; text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 0.5rem;">Ler o artigo <i class="fa-solid fa-arrow-right"></i></a>
                    </div>

                    <div class="premium-card" style="padding: 2rem; display: flex; flex-direction: column;">
                        <span style="font-size: 0.8rem; font-weight: 700; color: var(--first-color); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px;">Carreira</span>
                        <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; color: var(--title-color);">Vantagens do Currículo Online sobre o PDF</h3>
                        <p style="font-size: 0.95rem; color: var(--text-color); margin-bottom: 1.5rem; flex-grow: 1;">Descubra por que enviar um link exclusivo atrai mais atenção de recrutadores do que um PDF genérico.</p>
                        <a href="vantagens-curriculo-online.html" class="link-btn" style="align-self: flex-start; text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 0.5rem;">Ler o artigo <i class="fa-solid fa-arrow-right"></i></a>
                    </div>

                </div>
            </div>
        </section>
        
        <!-- Depoimentos / Google Reviews Section -->`;

html = html.replace('<!-- Depoimentos / Google Reviews Section -->', blogSection);

fs.writeFileSync('index.html', html);
console.log('Fixed index.html properly');
