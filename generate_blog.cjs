const fs = require('fs');
const path = require('path');

const indexHtml = fs.readFileSync('index.html', 'utf8');

const headerMatch = indexHtml.match(/([\s\S]*?)<main class="l-main">/);
const footerMatch = indexHtml.match(/<!-- Footer -->([\s\S]*)/);

if (!headerMatch || !footerMatch) {
    console.error("Could not find header or footer in index.html");
    process.exit(1);
}

let headerTemplate = headerMatch[1] + '<main class="l-main">\n';
let footerTemplate = '\n    </main>\n    <!-- Footer -->' + footerMatch[1];

// Update canonical URL in header template (placeholder)
headerTemplate = headerTemplate.replace('<link rel="canonical" href="https://digitalobjetiva.shop/index.html">', '<link rel="canonical" href="https://digitalobjetiva.shop/{{URL}}">');

const articles = [
    {
        filename: 'como-recuperar-senha-govbr.html',
        title: 'Como Recuperar Senha do GOV.BR de Forma Rápida | Digital Objetiva',
        description: 'Perdeu a senha do GOV.BR e não sabe como recuperar? Veja o passo a passo ou receba ajuda online imediata pelo WhatsApp.',
        content: `
        <section class="section" style="padding-top: 8rem; min-height: 70vh;">
            <div class="bd-grid">
                <div class="section-title_container">
                    <span class="section-subtitle">Dicas e Soluções</span>
                    <h1 class="section-title" style="font-size: 2.2rem; text-align: left;">Como recuperar a senha do GOV.BR quando tudo dá errado?</h1>
                </div>
                <div class="article-content" style="max-width: 800px; line-height: 1.8; color: var(--text-color); margin-top: 2rem;">
                    <p>Perder a senha do portal <b>GOV.BR</b> é uma das situações mais estressantes para quem precisa acessar serviços do governo, como o INSS, Receita Federal, Detran ou assinar documentos digitais.</p>
                    
                    <h3 style="color: var(--title-color); margin-top: 2rem; margin-bottom: 1rem;">O passo a passo básico</h3>
                    <p>Se você tem acesso ao e-mail ou telefone cadastrado, o processo é simples:</p>
                    <ul style="list-style: disc; margin-left: 2rem; margin-bottom: 2rem;">
                        <li>Acesse o portal Gov.br e digite seu CPF.</li>
                        <li>Clique em "Esqueci minha senha".</li>
                        <li>Escolha recuperar por reconhecimento facial (se tiver biometria no celular), ou enviar código para o e-mail/celular.</li>
                    </ul>

                    <h3 style="color: var(--title-color); margin-top: 2rem; margin-bottom: 1rem;">E quando o e-mail ou celular antigos não existem mais?</h3>
                    <p>É aqui que muita gente trava. Se você perdeu o número de celular ou não lembra a senha do e-mail antigo, o sistema não deixa você recuperar a senha facilmente. Você precisará recorrer ao suporte do seu banco conveniado ou, em último caso, preencher formulários no Ministério da Gestão, o que pode demorar dias.</p>
                    
                    <div style="background: rgba(14, 165, 233, 0.1); padding: 1.5rem; border-radius: 1rem; border-left: 4px solid var(--first-color); margin: 2rem 0;">
                        <h4 style="color: var(--first-color); margin-bottom: 0.5rem;"><i class="fa-solid fa-triangle-exclamation"></i> Precisa de urgência?</h4>
                        <p style="margin-bottom: 1rem;">Se você não pode esperar e precisa resolver isso hoje mesmo, a Digital Objetiva possui um serviço expresso de Recuperação e Aumento de Nível (Prata/Ouro) do GOV.BR.</p>
                        <a href="https://wa.me/5521970707616?text=Olá!%20Li%20o%20artigo%20e%20preciso%20de%20ajuda%20urgente%20para%20recuperar%20meu%20GOV.BR." class="button"><i class="fa-brands fa-whatsapp" style="margin-right: 8px;"></i> Recuperar meu GOV.BR com Especialista</a>
                    </div>
                </div>
            </div>
        </section>
        `
    },
    {
        filename: 'por-que-meu-notebook-trava-em-jogos.html',
        title: 'Por que meu PC ou Notebook trava em Jogos? | Digital Objetiva',
        description: 'Seu notebook está travando, esquentando ou com queda de FPS em jogos? Entenda os motivos e saiba como resolver na Costa Verde.',
        content: `
        <section class="section" style="padding-top: 8rem; min-height: 70vh;">
            <div class="bd-grid">
                <div class="section-title_container">
                    <span class="section-subtitle">Dicas de Manutenção</span>
                    <h1 class="section-title" style="font-size: 2.2rem; text-align: left;">Por que meu Notebook ou PC Gamer trava tanto nos jogos?</h1>
                </div>
                <div class="article-content" style="max-width: 800px; line-height: 1.8; color: var(--text-color); margin-top: 2rem;">
                    <p>Você está no meio de uma partida competitiva de Valorant, CS2 ou Warzone e, do nada, o FPS cai para 10, a tela congela ou o jogo fecha sozinho. Isso é frustrante, mas quase sempre tem solução técnica.</p>
                    
                    <h3 style="color: var(--title-color); margin-top: 2rem; margin-bottom: 1rem;">1. Superaquecimento (Thermal Throttling)</h3>
                    <p>Esse é o vilão número um, principalmente em notebooks. Quando o processador ou a placa de vídeo atingem temperaturas perigosas (acima de 90°C), o sistema automaticamente reduz o desempenho deles para evitar que queimem. O resultado? O jogo começa a travar horrores. A solução envolve uma <b>limpeza física interna profunda e a troca da pasta térmica</b> por uma de alta performance.</p>

                    <h3 style="color: var(--title-color); margin-top: 2rem; margin-bottom: 1rem;">2. HD Antigo ou Falta de Memória RAM</h3>
                    <p>Se você ainda usa um HD mecânico em vez de um SSD NVMe, o jogo vai demorar para carregar mapas e texturas, causando os famosos "engasgos" enquanto você anda pelo cenário. Além disso, jogos atuais exigem no mínimo 16GB de RAM em Dual Channel.</p>
                    
                    <h3 style="color: var(--title-color); margin-top: 2rem; margin-bottom: 1rem;">3. Windows Cheio de Lixo (Falta de Otimização)</h3>
                    <p>Muitos aplicativos rodando em segundo plano, antivírus pesados e configurações incorretas do Windows drenam os recursos que deveriam ir para o seu jogo.</p>
                    
                    <div style="background: rgba(14, 165, 233, 0.1); padding: 1.5rem; border-radius: 1rem; border-left: 4px solid var(--first-color); margin: 2rem 0;">
                        <h4 style="color: var(--first-color); margin-bottom: 0.5rem;"><i class="fa-solid fa-gamepad"></i> Pare de passar raiva</h4>
                        <p style="margin-bottom: 1rem;">Realizamos a Manutenção Preventiva (limpeza, troca de pasta térmica de prata) e a Otimização Gamer (via acesso remoto ou presencial na região de Mangaratiba).</p>
                        <a href="https://wa.me/5521970707616?text=Olá!%20Meu%20PC%20está%20travando%20nos%20jogos%20e%20quero%20fazer%20uma%20otimização/limpeza." class="button"><i class="fa-brands fa-whatsapp" style="margin-right: 8px;"></i> Quero Resolver Travamentos</a>
                    </div>
                </div>
            </div>
        </section>
        `
    },
    {
        filename: 'vantagens-curriculo-online.html',
        title: 'Vantagens do Currículo Online sobre o PDF Tradicional',
        description: 'Descubra por que o CurrículoClick online atrai mais atenção de recrutadores do que um arquivo PDF genérico. Faça o seu hoje.',
        content: `
        <section class="section" style="padding-top: 8rem; min-height: 70vh;">
            <div class="bd-grid">
                <div class="section-title_container">
                    <span class="section-subtitle">Carreira e Posicionamento</span>
                    <h1 class="section-title" style="font-size: 2.2rem; text-align: left;">Por que enviar um Currículo Online é melhor que um PDF comum?</h1>
                </div>
                <div class="article-content" style="max-width: 800px; line-height: 1.8; color: var(--text-color); margin-top: 2rem;">
                    <p>O mercado de trabalho mudou. Recrutadores recebem centenas de arquivos PDF idênticos todos os dias. Muitos deles mal formatados, difíceis de ler no celular e que acabam esquecidos em alguma pasta do computador do RH.</p>
                    
                    <h3 style="color: var(--title-color); margin-top: 2rem; margin-bottom: 1rem;">O impacto do Link Exclusivo</h3>
                    <p>Quando você envia um link com o seu nome (ex: <i>digitalobjetiva.shop/seu-nome</i>), você já demonstra um nível de profissionalismo e atualização tecnológica que 90% dos candidatos não têm. É a sua própria página na internet.</p>
                    
                    <h3 style="color: var(--title-color); margin-top: 2rem; margin-bottom: 1rem;">Leitura Perfeita no Celular</h3>
                    <p>A maioria dos recrutadores faz a primeira triagem pelo smartphone. O <b>CurrículoClick</b> adapta perfeitamente as informações para a tela pequena, sem precisar dar "zoom" como acontece nos PDFs.</p>
                    
                    <h3 style="color: var(--title-color); margin-top: 2rem; margin-bottom: 1rem;">Botão direto para seu WhatsApp</h3>
                    <p>No currículo online da Digital Objetiva, existe um botão de CTA (Call to Action) direto para o seu WhatsApp. O recrutador lê suas qualificações e com um clique já inicia uma conversa com você.</p>
                    
                    <div style="background: rgba(14, 165, 233, 0.1); padding: 1.5rem; border-radius: 1rem; border-left: 4px solid var(--first-color); margin: 2rem 0;">
                        <h4 style="color: var(--first-color); margin-bottom: 0.5rem;"><i class="fa-solid fa-id-card-clip"></i> Destaque-se na próxima entrevista</h4>
                        <p style="margin-bottom: 1rem;">Nós montamos o seu CurrículoClick por um valor único, sem mensalidades, e ainda te entregamos a versão em PDF de alta qualidade de brinde.</p>
                        <a href="https://wa.me/5521970707616?text=Olá!%20Li%20o%20artigo%20e%20quero%20fazer%20meu%20CurrículoClick." class="button"><i class="fa-brands fa-whatsapp" style="margin-right: 8px;"></i> Quero meu Currículo Online</a>
                    </div>
                </div>
            </div>
        </section>
        `
    }
];

articles.forEach(article => {
    let customHeader = headerTemplate
        .replace(/<title>.*?<\/title>/, '<title>' + article.title + '</title>')
        .replace(/<meta name="description"[\s\S]*?>/, '<meta name="description" content="' + article.description + '">')
        .replace(/{{URL}}/g, article.filename);
        
    let fullHtml = customHeader + article.content + footerTemplate;
    fs.writeFileSync(article.filename, fullHtml);
    console.log('Created ' + article.filename);
});
