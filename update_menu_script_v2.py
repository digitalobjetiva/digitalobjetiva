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
                    <li class=\"nav_item\"><a href=\"index.html#sobre\" class=\"nav_link\">Sobre</a></li>
                    <li class=\"nav_item\"><a href=\"index.html#servicos\" class=\"nav_link\">Soluções</a></li>
                    <li class=\"nav_item\"><a href=\"solucoes-empresas.html\" class=\"nav_link\">Empresas</a></li>
                    <li class=\"nav_item dropdown\">
                        <a href=\"#\" class=\"nav_link dropdown_toggle\" aria-haspopup=\"true\" aria-expanded=\"false\">
                            Manutenções <i class=\"fa-solid fa-chevron-down dropdown_icon\"></i>
                        </a>
                        <div class=\"dropdown_menu\">
                            <a href=\"manutencao-notebooks.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-laptop-medical\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Notebooks</span>
                                    <span class=\"dropdown_item-desc\">Reparo e otimização</span>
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
                                    <span class=\"dropdown_item-desc\">Manutenção de GPUs</span>
                                </div>
                            </a>
                            <a href=\"suporte-tecnico-remoto.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-headset\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Suporte Remoto</span>
                                    <span class=\"dropdown_item-desc\">Atendimento online</span>
                                </div>
                            </a>
                        </div>
                    </li>
                    <li class=\"nav_item\"><a href=\"curriculo-profissional-online.html\" class=\"nav_link\">CurrículoClick</a></li>
                    <li class=\"nav_item\"><a href=\"criacao-de-sites.html\" class=\"nav_link\">Websites</a></li>
                    <li class=\"nav_item\"><a href=\"index.html#social\" class=\"nav_link\">Marketing</a></li>
                    <li class=\"nav_item dropdown\">
                        <a href=\"#\" class=\"nav_link dropdown_toggle\" aria-haspopup=\"true\" aria-expanded=\"false\">
                            Presença Web <i class=\"fa-solid fa-chevron-down dropdown_icon\"></i>
                        </a>
                        <div class=\"dropdown_menu\">
                            <a href=\"presenca-web.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-globe\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Presença Web</span>
                                    <span class=\"dropdown_item-desc\">Destaque sua marca</span>
                                </div>
                            </a>
                            <a href=\"criacao-de-sites.html\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-code\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Websites</span>
                                    <span class=\"dropdown_item-desc\">Criação de sites</span>
                                </div>
                            </a>
                            <a href=\"index.html#social\" class=\"dropdown_item\">
                                <div class=\"nav_icon_box\"><i class=\"fa-solid fa-bullhorn\"></i></div>
                                <div class=\"dropdown_item-text\">
                                    <span class=\"dropdown_item-title\">Marketing</span>
                                    <span class=\"dropdown_item-desc\">Estratégias digitais</span>
                                </div>
                            </a>
                        </div>
                    </li>
                    <li class=\"nav_item\"><a href=\"index.html#contato\" class=\"nav_link\">Contato</a></li>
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
        
        # Replace the header block
        pattern = re.compile(r'<header[^\>]*id=\"header\"[^\>]*>.*?</header>', re.DOTALL | re.IGNORECASE)
        new_content = pattern.sub(html_header, content)
        
        if new_content != content:
            with open(f, 'w', encoding='utf-8') as file:
                file.write(new_content)
            print(f'Updated {f}')

print('HTML headers updated successfully.')
