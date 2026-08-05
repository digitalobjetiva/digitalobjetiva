import re

with open('style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Change gap in nav_list
css = re.sub(r'(\.nav_list\s*\{[^}]*gap:\s*)1\.2rem;', r'\g<1>0.8rem;', css)

# Change nav_link font size
css = re.sub(r'(\.nav_link\s*\{[^}]*font-size:\s*)0\.9rem;', r'\g<1>0.85rem;', css)

# Change media query breakpoint for mobile menu
css = css.replace('@media screen and (max-width: 1080px)', '@media screen and (max-width: 1180px)')

with open('style.css', 'w', encoding='utf-8') as f:
    f.write(css)

print("CSS adaptado.")
