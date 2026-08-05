import os, re
for f in os.listdir('.'):
    if f.endswith('.html'):
        with open(f, 'r', encoding='utf-8') as file:
            content = file.read()
        new_content = re.sub(r'href="style\.css(\?v=\d+)?"', 'href="style.css?v=2"', content)
        if new_content != content:
            with open(f, 'w', encoding='utf-8') as file:
                file.write(new_content)
print('Cache busted in HTML files.')
