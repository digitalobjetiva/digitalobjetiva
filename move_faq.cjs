const fs = require('fs');

let index = fs.readFileSync('index.html', 'utf8');

// Extrair a secao FAQ atual
const faqRegex = /<section class="section faq"[^>]*>[\s\S]*?<\/section>/i;
const faqMatch = index.match(faqRegex);
if (!faqMatch) {
    console.error("FAQ nao encontrado");
    process.exit(1);
}

// Remover o FAQ de onde está
index = index.replace(faqRegex, '');

// Construir o novo FAQ expandido
const novoFaq = `
<section class="section faq" id="faq">
    <div class="bd-grid">
        <div class="section-title_container center">
            <h2 class="section-title">Perguntas Frequentes (FAQ)</h2>
            <p class="section-description">Tire suas dúvidas sobre nossos serviços, prazos e formas de pagamento.</p>
        </div>
        <div class="faq_container" style="max-width: 800px; margin: 3rem auto 0; display: flex; flex-direction: column; gap: 1rem;">
            
            <details class="faq-item" style="background: rgba(255,255,255,0.02); border: 1px solid var(--premium-border); border-radius: 0.5rem; padding: 1.5rem; cursor: pointer;">
                <summary style="font-weight: 700; color: var(--title-color); list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    Quais são as formas de pagamento aceitas? <i class="fa-solid fa-chevron-down" style="color: var(--first-color);"></i>
                </summary>
                <p style="color: var(--text-color); margin-top: 1rem; font-size: var(--small-font-size);">
                    Aceitamos Pix (com aprovação imediata), cartões de crédito e boleto. Para projetos maiores como criação de sites, permitimos o pagamento de 50% de entrada e 50% na entrega.
                </p>
            </details>

            <details class="faq-item" style="background: rgba(255,255,255,0.02); border: 1px solid var(--premium-border); border-radius: 0.5rem; padding: 1.5rem; cursor: pointer;">
                <summary style="font-weight: 700; color: var(--title-color); list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    Qual o prazo médio de entrega dos serviços? <i class="fa-solid fa-chevron-down" style="color: var(--first-color);"></i>
                </summary>
                <p style="color: var(--text-color); margin-top: 1rem; font-size: var(--small-font-size);">
                    Serviços expressos (CurrículoClick, recuperação de GOV.BR, suporte remoto) são resolvidos em até 24h ou no mesmo dia. Para criação de sites e redes sociais, o prazo é de 7 a 15 dias úteis, dependendo do escopo do projeto.
                </p>
            </details>

            <details class="faq-item" style="background: rgba(255,255,255,0.02); border: 1px solid var(--premium-border); border-radius: 0.5rem; padding: 1.5rem; cursor: pointer;">
                <summary style="font-weight: 700; color: var(--title-color); list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    Como funciona o Atendimento Remoto? É seguro? <i class="fa-solid fa-chevron-down" style="color: var(--first-color);"></i>
                </summary>
                <p style="color: var(--text-color); margin-top: 1rem; font-size: var(--small-font-size);">
                    Sim, 100% seguro! Usamos o AnyDesk ou TeamViewer. Você acompanha tudo o que nosso técnico faz na sua tela, e assim que o programa for fechado, não temos mais nenhum acesso ao seu computador.
                </p>
            </details>

            <details class="faq-item" style="background: rgba(255,255,255,0.02); border: 1px solid var(--premium-border); border-radius: 0.5rem; padding: 1.5rem; cursor: pointer;">
                <summary style="font-weight: 700; color: var(--title-color); list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    Vocês fazem consertos físicos (hardware)? <i class="fa-solid fa-chevron-down" style="color: var(--first-color);"></i>
                </summary>
                <p style="color: var(--text-color); margin-top: 1rem; font-size: var(--small-font-size);">
                    Sim, realizamos reparo especializado em placas de notebooks, videogames e placas de vídeo na nossa bancada localizada em Mangaratiba - RJ (Costa Verde).
                </p>
            </details>

            <details class="faq-item" style="background: rgba(255,255,255,0.02); border: 1px solid var(--premium-border); border-radius: 0.5rem; padding: 1.5rem; cursor: pointer;">
                <summary style="font-weight: 700; color: var(--title-color); list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    Vocês emitem Nota Fiscal (NF)? <i class="fa-solid fa-chevron-down" style="color: var(--first-color);"></i>
                </summary>
                <p style="color: var(--text-color); margin-top: 1rem; font-size: var(--small-font-size);">
                    Sim! Somos uma empresa totalmente regularizada e emitimos Nota Fiscal (NFSE) para todos os serviços, atendendo clientes físicos (CPF) e jurídicos (CNPJ).
                </p>
            </details>

        </div>
    </div>
</section>
`;

// Inserir o FAQ NOVO logo abaixo do <section class="comparativo ..."> ... </section>
const comparativoRegex = /(<section class="comparativo section" id="comparativo">[\s\S]*?<\/section>)/i;
index = index.replace(comparativoRegex, '$1\n' + novoFaq);

fs.writeFileSync('index.html', index, 'utf8');

// Também atualizamos a página faq.html que foi recém-criada
let faqPage = fs.readFileSync('faq.html', 'utf8');
faqPage = faqPage.replace(/<section class="section faq"[^>]*>[\s\S]*?<\/section>/i, novoFaq);
fs.writeFileSync('faq.html', faqPage, 'utf8');

console.log("FAQ movido e expandido com sucesso.");
