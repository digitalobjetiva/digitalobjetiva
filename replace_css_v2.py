import re

with open('style.css', 'r', encoding='utf-8') as f:
    css = f.read()

new_css = """/* ==== NEW MANUS IA STYLE NAV ==== */
.header {
    width: 100%;
    background: rgba(8, 17, 31, 0.72);
    position: fixed;
    top: 0;
    left: 0;
    z-index: var(--z-fixed);
    transition: .4s;
    backdrop-filter: blur(18px);
    border-bottom: 1px solid rgba(148, 163, 184, 0.08);
}

/* Scroll header bg change */
.scroll-header {
    background: rgba(8, 17, 31, 0.92);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--premium-border);
    box-shadow: 0 18px 45px rgba(2,6,23,0.24);
}

.nav {
    height: var(--header-height);
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    max-width: 1400px;
    margin: 0 auto;
}

.nav_logo {
    flex: 1;
    font-family: var(--title-font);
    font-size: 1.25rem;
    font-weight: var(--font-semi-bold);
    color: var(--title-color);
}
.nav_logo a { display: flex; align-items: center; gap: .75rem; width: max-content; }
.nav_logo img { filter: drop-shadow(0 10px 18px rgba(14, 165, 233, 0.16)); }
.nav_logo b { color: var(--first-color); }

.nav_menu {
    flex: 3;
    display: flex;
    justify-content: center;
}

.nav_list {
    display: flex;
    align-items: center;
    gap: 1.2rem;
}

.nav_right {
    flex: 1;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 1rem;
}

.nav_link {
    color: var(--text-color);
    font-weight: var(--font-medium);
    transition: .3s;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    padding: 0.4rem;
}
.nav_link:hover, .nav_link.active {
    color: var(--first-color);
}

.nav_cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    background: linear-gradient(135deg, var(--secondary-color), #0ea5e9);
    padding: .6rem 1.2rem;
    border-radius: 99px;
    font-size: var(--small-font-size);
    font-weight: var(--font-semi-bold);
    box-shadow: 0 14px 30px rgba(16, 185, 129, 0.16);
    transition: .3s;
}
.nav_cta:hover { transform: translateY(-2px); box-shadow: 0 18px 42px rgba(14, 165, 233, 0.22); }

.nav_toggle {
    font-size: 1.5rem;
    color: var(--title-color);
    cursor: pointer;
    display: none;
}
.nav_mobile_footer { display: none; }

/* -- Dropdown (Manus Style) -- */
.nav_item.dropdown { position: relative; }
.dropdown_icon { margin-left: .4rem; font-size: .7rem; transition: transform .3s ease; }

.dropdown_menu {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 50%;
    transform: translateX(-50%) translateY(10px);
    background: rgba(11, 18, 32, 0.85);
    backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    padding: 12px;
    width: 340px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    opacity: 0;
    pointer-events: none;
    transition: all .3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.4);
}

.nav_item.dropdown:hover .dropdown_menu {
    opacity: 1;
    pointer-events: all;
    transform: translateX(-50%) translateY(0);
}
.nav_item.dropdown:hover .dropdown_icon { transform: rotate(180deg); }

.dropdown_item {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 16px;
    border-radius: 12px;
    transition: all .2s ease;
}
.dropdown_item:hover { background: rgba(255, 255, 255, 0.06); }

.dropdown_item-icon {
    background: rgba(14, 165, 233, 0.1);
    color: var(--first-color);
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    flex-shrink: 0;
    transition: all .2s ease;
}
.dropdown_item:hover .dropdown_item-icon {
    background: var(--first-color);
    color: #fff;
}

.dropdown_item-text { display: flex; flex-direction: column; }
.dropdown_item-title { color: var(--title-color); font-weight: var(--font-semi-bold); font-size: 0.95rem; margin-bottom: 2px; }
.dropdown_item-desc { color: var(--text-color); font-size: 0.8rem; line-height: 1.4; }

/* ---- MOBILE ---- */
@media screen and (max-width: 1080px) {
    .nav_toggle { display: block; }
    .nav_cta_desktop { display: none; } 
    .nav_right { flex: 0; }
    
    .nav_menu {
        position: fixed;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100vh;
        background: rgba(8, 14, 25, 0.98);
        backdrop-filter: blur(32px);
        padding: 6rem 2rem 4rem;
        transition: left .4s cubic-bezier(0.4, 0, 0.2, 1);
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;
        z-index: -1;
        overflow-y: auto;
    }
    .show-menu { left: 0; }

    .nav_list { flex-direction: column; gap: 0.8rem; width: 100%; align-items: flex-start; }
    .nav_link { font-size: 1.5rem; font-weight: var(--font-bold); color: var(--title-color); padding: 0.5rem 0; width: 100%; }
    
    .nav_item { width: 100%; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem; }
    .nav_item:last-child { border-bottom: none; }
    
    .nav_item.dropdown { width: 100%; }
    .nav_item.dropdown > a { font-size: 1.5rem; pointer-events: none; } 
    
    .dropdown_menu {
        position: static;
        transform: none;
        width: 100%;
        background: transparent;
        border: none;
        box-shadow: none;
        padding: 1rem 0 0 1rem;
        opacity: 1;
        pointer-events: all;
        display: flex;
    }
    .dropdown_item { padding: 0.75rem 0; gap: 12px; }
    .dropdown_item:hover { background: transparent; }
    .dropdown_item-icon { width: 36px; height: 36px; font-size: 1rem; border-radius: 8px; }
    .dropdown_item-title { font-size: 1rem; }
    .dropdown_item-desc { font-size: 0.85rem; }
    
    .nav_mobile_footer {
        display: block;
        margin-top: 2rem;
        padding-top: 2rem;
        width: 100%;
    }
    .nav_mobile_footer .nav_cta { width: 100%; padding: 1.2rem; font-size: var(--normal-font-size); border-radius: 12px; }
}"""

pattern = re.compile(r'/\* ==== NEW MANUS IA STYLE NAV ==== \*/.*?/\* --- Hero --- \*/', re.DOTALL)
if pattern.search(css):
    new_content = pattern.sub(new_css + '\n\n/* --- Hero --- */', css)
    with open('style.css', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Replaced style block.")
else:
    print("Pattern not found, trying old block.")
    pattern2 = re.compile(r'/\* --- Header & Nav --- \*/.*?/\* --- Hero --- \*/', re.DOTALL)
    if pattern2.search(css):
        new_content = pattern2.sub(new_css + '\n\n/* --- Hero --- */', css)
        with open('style.css', 'w', encoding='utf-8') as f:
            f.write(new_content)
        print("Replaced old block.")
    else:
        print("Could not find insertion point.")
