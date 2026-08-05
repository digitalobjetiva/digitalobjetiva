import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]
for file in html_files:
    try:
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # We only want to replace inside the header
        header_pattern = re.compile(r'(<header[^>]*id="header"[^>]*>.*?)</header>', re.DOTALL | re.IGNORECASE)
        match = header_pattern.search(content)
        if match:
            header_content = match.group(1)
            # Shorten texts
            header_content = header_content.replace('>CurrículoClick<', '>Currículo<')
            header_content = header_content.replace('>Presença Web<', '>Presença<')
            
            new_content = content[:match.start()] + header_content + '</header>' + content[match.end():]
            with open(file, 'w', encoding='utf-8') as f:
                f.write(new_content)
    except Exception as e:
        pass
print("Textos reduzidos no HTML.")
