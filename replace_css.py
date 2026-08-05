import re

with open('style.css', 'r', encoding='utf-8') as f:
    css = f.read()

with open('style-temp.css', 'r', encoding='utf-8') as f:
    new_css = f.read()

pattern = re.compile(r'/\* --- Header & Nav --- \*/.*?/\* --- Hero --- \*/', re.DOTALL)

if pattern.search(css):
    new_content = pattern.sub('/* --- Header & Nav --- */\n' + new_css + '\n\n/* --- Hero --- */', css)
    with open('style.css', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("style.css updated.")
else:
    print("Pattern not found in style.css.")
