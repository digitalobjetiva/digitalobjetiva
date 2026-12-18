const fs = require('fs');

const menuHtml = `
<ul class="nav_list">
    <!-- SOBRE NÓS COMO PRIMEIRA OPÇÃO -->
    <li class="nav_item"><a href="sobre-nos.html" class="nav_link"><div class="mobile_nav_icon_box"><i class="fa-solid fa-circle-info"></i></div><span>Sobre Nós</span></a></li>

    <!-- PARA VOCÊ -->
    <li class="nav_item dropdown">
        <a href="#" class="nav_link dropdown_toggle" aria-haspopup="true" aria-expanded="false">
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div class="mobile_nav_icon_box"><i class="fa-solid fa-user"></i></div>
                <span>Para Você</span>
            </div> 
            <i class="fa-solid fa-chevron-down dropdown_icon"></i>
        </a>
        <div class="dropdown_menu">
            <a href="recuperacao-gov-br.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-id-card"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Conta GOV.BR</span>
                    <span class="dropdown_item-desc">Recuperação e nível Ouro/Prata</span>
                </div>
            </a>
            <a href="suporte-tecnico-remoto.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-headset"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Suporte Remoto Pessoal</span>
                    <span class="dropdown_item-desc">Otimização de PC e foco Gamer</span>
                </div>
            </a>
            <a href="servicos-digitais.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-bolt"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Serviços Expressos</span>
                    <span class="dropdown_item-desc">Detran, IRPF, MEI, CPF e Serasa</span>
                </div>
            </a>
        </div>
    </li>

    <!-- PARA SUA EMPRESA -->
    <li class="nav_item dropdown">
        <a href="#" class="nav_link dropdown_toggle" aria-haspopup="true" aria-expanded="false">
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div class="mobile_nav_icon_box"><i class="fa-solid fa-building"></i></div>
                <span>Para Sua Empresa</span>
            </div> 
            <i class="fa-solid fa-chevron-down dropdown_icon"></i>
        </a>
        <div class="dropdown_menu">
            <a href="solucoes-empresas.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-network-wired"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Suporte de TI & Remoto</span>
                    <span class="dropdown_item-desc">Advogados, PJe/Tokens e estabilidade</span>
                </div>
            </a>
            <a href="criacao-de-sites.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-laptop-code"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Websites & Cardápios</span>
                    <span class="dropdown_item-desc">Institucionais, landing pages e menus</span>
                </div>
            </a>
            <a href="presenca-web.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-bullhorn"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Google & Redes Sociais</span>
                    <span class="dropdown_item-desc">Google Maps, Meta Ads e identidade</span>
                </div>
            </a>
            <a href="solucoes-empresas.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-cogs"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Sistemas & Automação</span>
                    <span class="dropdown_item-desc">Gestão comercial e integração de IA</span>
                </div>
            </a>
            <a href="solucoes-empresas.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-handshake"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Planos Mensais de TI</span>
                    <span class="dropdown_item-desc">Contratos preventivos de TI</span>
                </div>
            </a>
        </div>
    </li>

    <!-- MANUTENÇÃO DE HARDWARE -->
    <li class="nav_item dropdown">
        <a href="#" class="nav_link dropdown_toggle" aria-haspopup="true" aria-expanded="false">
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div class="mobile_nav_icon_box"><i class="fa-solid fa-screwdriver-wrench"></i></div>
                <span>Manutenção Física</span>
            </div> 
            <i class="fa-solid fa-chevron-down dropdown_icon"></i>
        </a>
        <div class="dropdown_menu">
            <a href="manutencao-notebooks.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-laptop-medical"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Notebooks</span>
                    <span class="dropdown_item-desc">Placa-mãe, BIOS, solda BGA e telas</span>
                </div>
            </a>
            <a href="manutencao-games-joysticks.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-gamepad"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Videogames & Controles</span>
                    <span class="dropdown_item-desc">Limpeza, drift 3D e portas HDMI</span>
                </div>
            </a>
            <a href="manutencao-placas-video.html" class="dropdown_item">
                <div class="nav_icon_box"><i class="fa-solid fa-microchip"></i></div>
                <div class="dropdown_item-text">
                    <span class="dropdown_item-title">Placas de Vídeo (GPUs)</span>
                    <span class="dropdown_item-desc">Pasta térmica, reballing e circuitos</span>
                </div>
            </a>
        </div>
    </li>
    
    <!-- CURRÍCULOCLICK NO PRINCIPAL -->
    <li class="nav_item"><a href="curriculoclick.html" class="nav_link"><div class="mobile_nav_icon_box"><i class="fa-solid fa-file-lines"></i></div><span>CurrículoClick</span></a></li>
</ul>
`;

let indexHtml = fs.readFileSync('index.html', 'utf8');
const navListRegex = /<ul class="nav_list">[\s\S]*?<\/ul>/i;
indexHtml = indexHtml.replace(navListRegex, menuHtml);

fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Menu atualizado no index.html (Sobre em primeiro e Curriculo no final)');
