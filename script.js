/* 
  Digital Objetiva - Interactivity & Animations 1.0
  Scroll Effects | Intersection Observer | Form Handling
*/

document.addEventListener('DOMContentLoaded', () => {
    
    /* --- Show Menu Mobile --- */
    const navMenu = document.getElementById('nav-menu'),
          navToggle = document.getElementById('nav-toggle'),
          navLinks = document.querySelectorAll('.nav_link:not(.dropdown_toggle), .dropdown_menu a');

    if(navToggle){
        navToggle.addEventListener('click', () =>{
            navMenu.classList.toggle('show-menu');
            document.body.classList.toggle('no-scroll');
            
            // Toggle hamburger icon to X
            const icon = navToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('show-menu')) {
                    icon.classList.remove('fa-bars-staggered');
                    icon.classList.add('fa-xmark');
                } else {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars-staggered');
                }
            }
        });
    }

    // Fechar menu ao clicar em um link (exceto o toggle do dropdown)
    navLinks.forEach(n => n.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.classList.remove('no-scroll');
        
        // Reset icon to hamburger
        if(navToggle) {
            const icon = navToggle.querySelector('i');
            if(icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars-staggered');
            }
        }
    }));

    /* --- Mobile Dropdown Toggle --- */
    const dropdownToggles = document.querySelectorAll('.dropdown_toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const parent = toggle.parentElement;
            parent.classList.toggle('active-dropdown');
        });
    });

    /* --- Optimized Scroll Events (requestAnimationFrame) --- */
    let isScrolling = false;

    function handleScroll() {
        const scrollY = window.pageYOffset;
        
        // 1. Scroll Header
        const header = document.getElementById('header');
        if(header) {
            if(scrollY >= 50) header.classList.add('scroll-header'); 
            else header.classList.remove('scroll-header');
        }

        // 2. Active Link Highlighting
        const sections = document.querySelectorAll('section[id]');
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
                document.querySelector('.nav_menu a[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav_menu a[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });

        // 3. Scroll Up
        const scrollUpBtn = document.getElementById('scroll-up');
        if(scrollUpBtn) {
            if(scrollY >= 200) scrollUpBtn.classList.add('show-scroll');
            else scrollUpBtn.classList.remove('show-scroll');
        }

        isScrolling = false;
    }

    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(handleScroll);
            isScrolling = true;
        }
    }, { passive: true });


    /* --- Scroll Reveal Animations --- */
    // Adiciona classe de revelação aos elementos
    const revealElements = [
        '.hero_data', '.hero_img', 
        '.sobre_text', '.sobre_card-grid',
        '.servico-card', '.section-title_container',
        '.highlight_data', '.highlight_preview',
        '.info-item', '.suporte_container',
        '.social_card', '.contato_info', '.contato_form'
    ];

    revealElements.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => el.classList.add('sr-reveal'));
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Opcional: parar de observar após revelar
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.sr-reveal').forEach(el => revealObserver.observe(el));


    /* --- Form Submission to WhatsApp --- */
    const contatoForm = document.querySelector('.contato_form');
    if (contatoForm) {
        contatoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nome = contatoForm.querySelector('input[type="text"]').value;
            const email = contatoForm.querySelector('input[type="email"]').value;
            const mensagem = contatoForm.querySelector('textarea').value;
            
            const textoWhastApp = `Olá! Meu nome é ${nome} (${email}). Estou vindo do site da Digital Objetiva e gostaria de suporte com o seguinte:\n\n${mensagem}`;
            
            const encodedText = encodeURIComponent(textoWhastApp);
            const waUrl = `https://wa.me/5521970707616?text=${encodedText}`;
            
            window.open(waUrl, '_blank');
        });
    }

    /* --- Remove Loading Class --- */
    window.onload = () => {
        document.body.classList.remove('js-loading');
    };

});

/* --- Cookie Consent LGPD --- */
document.addEventListener('DOMContentLoaded', () => {
    initCookieConsent();
});

function initCookieConsent() {
    const consent = localStorage.getItem('cookie_consent');
    if (consent === 'accepted') {
        loadAnalytics();
    } else if (!consent) {
        showCookieBanner();
    }
}

function loadAnalytics() {
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = 'https://www.googletagmanager.com/gtag/js?id=G-7F8KQ2E65Z';
    document.head.appendChild(script1);
    
    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-7F8KQ2E65Z');
    `;
    document.head.appendChild(script2);

    // Meta Pixel (somente apos consentimento)
    if (!window.fbq) {
      window.fbq = function(){ window.fbq.callMethod ? window.fbq.callMethod.apply(window.fbq, arguments) : window.fbq.queue.push(arguments); };
      window._fbq = window.fbq;
      window.fbq.push = window.fbq;
      window.fbq.loaded = true;
      window.fbq.version = '2.0';
      window.fbq.queue = [];
      const pixelScript = document.createElement('script');
      pixelScript.async = true;
      pixelScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(pixelScript);
      window.fbq('init', '1932103981292793');
      window.fbq('track', 'PageView');
    }
    trackWhatsAppClicks();
}

function trackWhatsAppClicks() {
    if (window.__whatsappTrackingBound) return;
    window.__whatsappTrackingBound = true;
    document.addEventListener('click', (event) => {
        const link = event.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com/"], a[href*="web.whatsapp.com/"]');
        if (!link) return;
        const params = {
            event_category: 'engagement',
            event_label: link.href,
            page_path: window.location.pathname
        };
        if (typeof window.gtag === 'function') window.gtag('event', 'whatsapp_click', params);
        if (typeof window.fbq === 'function') window.fbq('track', 'Contact', { content_name: 'WhatsApp', page_path: window.location.pathname });
    });
}

function showCookieBanner() {
    const bannerHTML = `
    <div id="cookie-banner" class="cookie-banner">
        <div class="cookie-content">
            <div class="cookie-text">
                <h3><i class="fa-solid fa-cookie-bite" style="color: var(--first-color);"></i> Privacidade & Cookies</h3>
                <p>Nós usamos cookies essenciais para o funcionamento do site e cookies analíticos para melhorar sua experiência. Escolha quais deseja permitir.</p>
            </div>
            <div class="cookie-buttons">
                <a href="politica-de-cookies.html" class="cookie-btn cookie-link">Ver Política</a>
                <button id="btn-reject-cookies" class="cookie-btn cookie-reject">Apenas Essenciais</button>
                <button id="btn-accept-cookies" class="cookie-btn cookie-accept">Aceitar Todos</button>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', bannerHTML);

    document.getElementById('btn-accept-cookies').addEventListener('click', () => {
        localStorage.setItem('cookie_consent', 'accepted');
        document.getElementById('cookie-banner').classList.add('hide');
        loadAnalytics();
    });

    document.getElementById('btn-reject-cookies').addEventListener('click', () => {
        localStorage.setItem('cookie_consent', 'rejected');
        document.getElementById('cookie-banner').classList.add('hide');
    });
}
// --- Canais oficiais no rodapé (2026-12-19) ---
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.footer_social-list').forEach(el => {
        el.innerHTML = [
            ['https://wa.me/5521970707616','Nosso WhatsApp','fa-whatsapp'],
            ['https://www.instagram.com/digitalobjetiva/','Siga-nos no Instagram','fa-instagram'],
            ['https://www.youtube.com/@digitalobjetiva','Nosso canal no YouTube','fa-youtube'],
            ['https://www.tiktok.com/@digitalobjetiva','Siga-nos no TikTok','fa-tiktok'],
            ['https://www.facebook.com/digitalobjetiva','Siga-nos no Facebook','fa-facebook'],
            ['https://share.google/UZz7PO2JwWeOipDxe','Perfil do Google Meu Negócio','fa-google']
        ].map(([href,label,icon]) => `<a href="${href}" aria-label="${label}" target="_blank" rel="noopener"><i class="fa-brands ${icon}"></i></a>`).join('');
    });
});
