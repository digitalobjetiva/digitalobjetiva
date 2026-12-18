const fs = require('fs');

// 1. Clonar segunda-via-contas.html para consultas-cpf-serasa.html
let consultasHtml = fs.readFileSync('segunda-via-contas.html', 'utf8');

consultasHtml = consultasHtml.replace(/Segunda Via & Contas: Emitimos sua 2ª via de conta de luz, água e boletos em minutos/g, 'Consultas CPF, Serasa, PIS e Título de Eleitor. Emitimos e regularizamos seus documentos de forma rápida e segura.');
consultasHtml = consultasHtml.replace(/Segunda Via & Contas \| Luz, Água e Boletos Online 📄/g, 'Consultas CPF & Mais | Serasa, PIS, Seguro-Desemprego 🔎');
consultasHtml = consultasHtml.replace(/Perdeu sua conta ou boleto\? Emitimos sua segunda via na hora/g, 'Precisa consultar seu CPF, Serasa ou emitir o Título de Eleitor? Fazemos tudo online para você.');
consultasHtml = consultasHtml.replace(/Segunda Via de Contas e Documentos \| Rápido 📄/g, 'Consultas CPF & Mais | Rápido 🔎');
consultasHtml = consultasHtml.replace(/Segunda Via de Contas, Boletos, Luz, Água e IPTU/g, 'Consultas CPF, Serasa, PIS e Seguro-Desemprego');
consultasHtml = consultasHtml.replace(/segunda-via-contas\.html/g, 'consultas-cpf-serasa.html');
consultasHtml = consultasHtml.replace(/fa-file-invoice-dollar/g, 'fa-magnifying-glass-dollar');
consultasHtml = consultasHtml.replace(/SOS <b>Contas e Consultas<\/b>/g, 'SOS <b>Consultas & Mais<\/b>');
consultasHtml = consultasHtml.replace(/Cansado de lutar com sites de operadoras lentos ou esquecer a senha\? Nós buscamos sua segunda via de conta, emitimos boletos e consultamos sua situação no SPC\/Serasa na hora\./g, 'Precisa saber sua situação no SPC/Serasa, regularizar o CPF, ou dar entrada no Seguro-Desemprego? Nós resolvemos toda a burocracia para você, de forma online e rápida.');

// Replacing the services list in the body
consultasHtml = consultasHtml.replace(/<h3>Emissão de 2ª Via<\/h3>[\s\S]*?<\/ul>/, '<h3>Consulta SPC / Serasa (Score)</h3><p>Verificamos pendências no seu CPF e detalhamos sua situação financeira para você limpar seu nome com segurança.</p>');
consultasHtml = consultasHtml.replace(/<h3>Boletos Atrasados<\/h3>[\s\S]*?<\/ul>/, '<h3>CPF e Título de Eleitor</h3><p>Emissão de 2ª via de CPF, regularização na Receita Federal e emissão/transferência do Título de Eleitor.</p>');
consultasHtml = consultasHtml.replace(/<h3>Tributos e Taxas<\/h3>[\s\S]*?<\/ul>/, '<h3>Seguro-Desemprego e PIS</h3><p>Damos entrada no seu Seguro-Desemprego pelo portal GOV.BR e verificamos abonos salariais do PIS/PASEP.</p>');
consultasHtml = consultasHtml.replace(/<h3>Certidões Negativas<\/h3>[\s\S]*?<\/ul>/, '<h3>Certidões Negativas (Nada Consta)</h3><p>Emitimos certidões criminais, trabalhistas e eleitorais exigidas em concursos e novas contratações.</p>');

fs.writeFileSync('consultas-cpf-serasa.html', consultasHtml);
console.log('Created consultas-cpf-serasa.html');

// 2. Clonar solucoes-empresas.html para sistemas-automacao.html
let sistemasHtml = fs.readFileSync('solucoes-empresas.html', 'utf8');

sistemasHtml = sistemasHtml.replace(/Sistemas web sob medida, automação de processos e integração de Inteligência Artificial \(IA\) para redução de custos e aumento de eficiência em empresas de Itaguaí, Mangaratiba e região\./g, 'Desenvolvimento de pequenos sistemas e automação com Inteligência Artificial para alavancar seu negócio na Costa Verde.');
sistemasHtml = sistemasHtml.replace(/Sistemas Web e IA para Empresas \| Itaguaí e Mangaratiba 🚀/g, 'Sistemas & Automação | Integração de IA 🚀');
sistemasHtml = sistemasHtml.replace(/Sistemas e IA para Redução de Custos \| Digital Objetiva 💼/g, 'Sistemas e Automação para Negócios | Digital Objetiva 💼');
sistemasHtml = sistemasHtml.replace(/Sistemas Web e IA para Empresas \| Itaguaí e Mangaratiba \| Digital Objetiva/g, 'Sistemas, Automação e IA para Negócios | Digital Objetiva');
sistemasHtml = sistemasHtml.replace(/solucoes-empresas\.html/g, 'sistemas-automacao.html');

sistemasHtml = sistemasHtml.replace(/Tecnologia B2B/g, 'Tecnologia Aplicada');
sistemasHtml = sistemasHtml.replace(/Sistemas sob medida e <b>Integração de IA<\/b>/g, 'Sistemas Ágeis e <b>Integração de IA<\/b>');
sistemasHtml = sistemasHtml.replace(/Muitas empresas perdem dinheiro com processos manuais, planilhas confusas e atendimento lento\. Desenvolvemos soluções tecnológicas sob medida para otimizar sua operação e colocar a Inteligência Artificial para trabalhar para você\./g, 'Automação de planilhas, desenvolvimento de pequenos sistemas sob medida e Chatbots com Inteligência Artificial para organizar sua empresa e agilizar o atendimento.');

fs.writeFileSync('sistemas-automacao.html', sistemasHtml);
console.log('Created sistemas-automacao.html');
