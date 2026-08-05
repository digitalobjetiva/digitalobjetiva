import os
import re

def get_header(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    match = re.search(r'<header.*?</header>', content, re.DOTALL)
    if match:
        return match.group(0)
    return None

def main():
    header_content = get_header('index.html')
    if not header_content:
        print("Could not find header in index.html")
        return
    
    html_files = [f for f in os.listdir('.') if f.endswith('.html') and f != 'index.html']
    
    updated_count = 0
    for f in html_files:
        with open(f, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Replace existing header with the new one
        new_content, count = re.subn(r'<header.*?</header>', header_content.replace('\\', '\\\\'), content, flags=re.DOTALL)
        
        if count > 0 and new_content != content:
            with open(f, 'w', encoding='utf-8') as file:
                file.write(new_content)
            updated_count += 1
            print(f"Updated {f}")
            
    print(f"Successfully updated {updated_count} files.")

if __name__ == '__main__':
    main()
