import os
import re

css_content = """/* ==== NEW MANUS IA STYLE NAV ==== */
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
    flex: 2;
    display: flex;
    justify-content: center;
}

.nav_list {
    display: flex;
    align-items: center;
    gap: 1.5rem;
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
    font-size: 0.95rem;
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
    z-index: 1000;
}
.nav_mobile_footer { display: none; }

/* -- Dropdown (Manus Style) -- */
.nav_item.dropdown { position: relative; }
.dropdown_icon { margin-left: .4rem; font-size: .7rem; transition: transform .3s ease; }

.dropdown_menu {
    position: absolute;
    top: calc(100% + 1rem);
    left: 50%;
    transform: translateX(-50%) translateY(15px);
    background: rgba(11, 18, 32, 0.92);
    backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    padding: 12px;
    width: 320px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: all .3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.4);
}

.nav_item.dropdown:hover .dropdown_menu {
    opacity: 1;
    visibility: visible;
    pointer-events: all;
    transform: translateX(-50%) translateY(0);
}
.nav_item.dropdown:hover .dropdown_icon { transform: rotate(180deg); color: var(--first-color); }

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
    box-shadow: 0 8px 24px rgba(14, 165, 233, 0.3);
}

.dropdown_item-text { display: flex; flex-direction: column; }
.dropdown_item-title { color: var(--title-color); font-weight: var(--font-semi-bold); font-size: 0.95rem; margin-bottom: 2px; }
.dropdown_item-desc { color: var(--text-color); font-size: 0.8rem; line-height: 1.4; }

/* ---- MOBILE ---- */
@media screen and (max-width: 1180px) {
    .nav_toggle { display: block; }
    .nav_cta_desktop { display: none; } 
    .nav_right { flex: 0; }
    
    .nav_menu {
        position: fixed;
        top: 0;
        right: -100%;
        width: 100%;
        height: 100vh;
        background: rgba(8, 14, 25, 0.98);
        backdrop-filter: blur(32px);
        padding: 6rem 2rem 4rem;
        transition: right .4s cubic-bezier(0.4, 0, 0.2, 1);
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;
        z-index: 999;
        overflow-y: auto;
    }
    .nav_menu.show-menu { right: 0; }

    .nav_list { flex-direction: column; gap: 0.5rem; width: 100%; align-items: flex-start; }
    .nav_link { font-size: 1.35rem; font-weight: var(--font-bold); color: var(--title-color); padding: 0.75rem 0; width: 100%; display: flex; justify-content: space-between; align-items: center; }
    
    .nav_item { width: 100%; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .nav_item:last-child { border-bottom: none; }
    
    .nav_item.dropdown { width: 100%; }
    
    .dropdown_menu {
        position: static;
        transform: none;
        width: 100%;
        background: transparent;
        border: none;
        box-shadow: none;
        padding: 0;
        margin-top: 0;
        height: 0;
        opacity: 0;
        overflow: hidden;
        visibility: hidden;
        transition: all 0.3s ease;
    }
    
    .nav_item.dropdown.active-dropdown .dropdown_menu {
        height: auto;
        opacity: 1;
        visibility: visible;
        padding: 1rem 0 1rem 1rem;
        border-left: 2px solid var(--first-color);
        margin-left: 1rem;
        margin-top: 0.5rem;
    }
    
    .nav_item.dropdown.active-dropdown .dropdown_icon { transform: rotate(180deg); color: var(--first-color); }

    .dropdown_item { padding: 0.75rem 0; gap: 12px; }
    .dropdown_item:hover { background: transparent; }
    .dropdown_item-icon { width: 36px; height: 36px; font-size: 1rem; border-radius: 8px; }
    .dropdown_item-title { font-size: 1rem; }
    .dropdown_item-desc { font-size: 0.85rem; display: none; }
    
    .nav_mobile_footer {
        display: block;
        margin-top: 2rem;
        padding-top: 2rem;
        width: 100%;
    }
    .nav_mobile_footer .nav_cta { width: 100%; padding: 1.2rem; font-size: var(--normal-font-size); border-radius: 12px; }
}
"""

with open('style.css', 'r', encoding='utf-8') as f:
    content = f.read()

pattern = re.compile(r'/\* ==== NEW MANUS IA STYLE NAV ====\ \*/.*?(?=/\* --- Hero --- \*/)', re.DOTALL | re.IGNORECASE)
new_content = pattern.sub(css_content, content)

# Check for .no-scroll rule
if '.no-scroll' not in new_content:
    new_content += "\n\n/* Utils */\nbody.no-scroll { overflow: hidden; }"

if new_content != content:
    with open('style.css', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("style.css updated successfully.")
else:
    print("No changes made. Pattern not found?")
