import os
import re

html_header = """    <header class=\"header\" id=\"header\">
        <nav class=\"nav bd-grid\">
            <div class=\"nav_logo\">
                <a href=\"index.html\">
                    <img src=\"Logo/logodo.png\" alt=\"Digital Objetiva Logo\" style=\"height: 40px;\">
                    <span>Digital <b>Objetiva</b></span>
                </a>
            </div>

            <div class=\"nav_menu\" id=\"nav-menu\">
                <ul class=\"nav_list\">
                    <li class=\"nav_item\"><a href=\"index.html#sobre\" class=\"nav_link\"><div class=\"mobile_nav_icon_box\"><i class=\"fa-solid fa-circle-info\"></i></div><span>Sobre</span></a></li>
                    <li class=\"nav_item\"><a href=\"index.html#servicos\" class=\"nav_link\"><div class=\"mobile_nav_icon_box\"><i class=\"fa-solid fa-lightbulb\"></i></div><span>Soluções</span></a></li>
                    <li class=\"nav_item\"><a href=\"solucoes-empresas.html\" class=\"nav_link\"><div class=\"mobile_nav_icon_box\"><i class=\"fa-solid fa-building\"></i></div><span>Empresas</span></a></li>
                    <li class=\"nav_item dropdown\">
                        <a href=\"#\" class=\"nav_link dropdown_toggle\" aria-haspopup=\"true\" aria-expanded=\"false\">
                            <div style=\"display: flex; align-items: center; gap: 1rem;\"><div class=\"mobile_nav_icon_box\"><i class=\"fa-solid fa-screwdriver-wrench\"></i></div><span>Manutenções</span></div> <i class=\"fa-solid fa-chevron-down dropdown_icon\"></i>
                        </a>
                        <div class=\"dropdown_menu\">
                            <a href=\"manutencao-notebooks.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-laptop-medical\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Notebooks</span>
                                    <span class=\"dropdown_item-desc\">Reparos e otimizações</span>
                                </div>
                            </a>
                            <a href=\"manutencao-games-joysticks.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-gamepad\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Games</span>
                                    <span class=\"dropdown_item-desc\">Consoles e controles</span>
                                </div>
                            </a>
                            <a href=\"manutencao-placas-video.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-microchip\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Placas de Vídeo</span>
                                    <span class=\"dropdown_item-desc\">Manutenção em GPUs</span>
                                </div>
                            </a>
                            <a href=\"suporte-tecnico-remoto.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-headset\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Suporte Remoto</span>
                                    <span class=\"dropdown_item-desc\">Assistência à distância</span>
                                </div>
                            </a>
                        </div>
                    </li>
                    <li class=\"nav_item\"><a href=\"curriculo-profissional-online.html\" class=\"nav_link\"><div class=\"mobile_nav_icon_box\"><i class=\"fa-solid fa-file-invoice\"></i></div><span>Currículo</span></a></li>
                    <li class=\"nav_item dropdown\">
                        <a href=\"#\" class=\"nav_link dropdown_toggle\" aria-haspopup=\"true\" aria-expanded=\"false\">
                            <div style=\"display: flex; align-items: center; gap: 1rem;\"><div class=\"mobile_nav_icon_box\"><i class=\"fa-solid fa-globe\"></i></div><span>Presença Web</span></div> <i class=\"fa-solid fa-chevron-down dropdown_icon\"></i>
                        </a>
                        <div class=\"dropdown_menu\">
                            <a href=\"criacao-de-sites.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-code\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Websites Profissionais</span>
                                    <span class=\"dropdown_item-desc\">Sites institucionais e landing pages</span>
                                </div>
                            </a>
                            <a href=\"index.html#social\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-bullhorn\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Marketing Digital</span>
                                    <span class=\"dropdown_item-desc\">Gestão de redes e tráfego pago</span>
                                </div>
                            </a>
                            <a href=\"presenca-web.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-chart-line\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Presença Web & SEO</span>
                                    <span class=\"dropdown_item-desc\">Google Meu Negócio e autoridade</span>
                                </div>
                            </a>
                        </div>
                    </li>
                    <li class=\"nav_item\"><a href=\"index.html#contato\" class=\"nav_link\"><div class=\"mobile_nav_icon_box\"><i class=\"fa-solid fa-envelope\"></i></div><span>Contato</span></a></li>
                </ul>
            </div>

            <div class=\"nav_right\">
                <a href=\"https://wa.me/5521970707616?text=Olá!%20Vim%20pelo%20site%20da%20Digital%20Objetiva%20e%20quero%20um%20atendimento.\" class=\"nav_cta nav_cta_desktop\" target=\"_blank\" rel=\"noopener\">
                    <i class=\"fa-brands fa-whatsapp\" style=\"margin-right: 5px;\"></i> WhatsApp
                </a>
                <div class=\"nav_toggle\" id=\"nav-toggle\" aria-label=\"Abrir menu\" aria-expanded=\"false\" role=\"button\" tabindex=\"0\">
                    <i class=\"fa-solid fa-bars-staggered\"></i>
                </div>
            </div>
        </nav>
    </header>"""

for f in os.listdir('.'):
    if f.endswith('.html'):
        with open(f, 'r', encoding='utf-8') as file:
            content = file.read()
        
        pattern = re.compile(r'<header[^\>]*id=\"header\"[^\>]*>.*?</header>', re.DOTALL | re.IGNORECASE)
        new_content = pattern.sub(html_header, content)
        
        if new_content != content:
            with open(f, 'w', encoding='utf-8') as file:
                file.write(new_content)
            print(f'Updated {f}')

print('HTML updated.')
