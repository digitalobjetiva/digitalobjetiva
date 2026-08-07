const fs = require('fs');
const path = require('path');

const dir = './';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

let updatedCount = 0;

for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Use regex to find <div class="seguranca-box" ... > ... <a href="..." class="..." style="...">...</a> ... </div>
    // This is tricky because HTML parsing with Regex is fragile. 
    // Instead, let's just find any `<a href="https://wa.me/..."` that contains `class="button` that is inside a file that HAS `seguranca-box`.
    // Actually, it's safer to just look for ANY button that is inside the `seguranca-box`.

    if (content.includes('seguranca-box')) {
        // Split by seguranca-box and replace the first <a class="button"... in the chunk after it.
        let chunks = content.split('seguranca-box');
        let newContent = chunks[0];

        for (let i = 1; i < chunks.length; i++) {
            let chunk = chunks[i];
            
            // Find the first <a ... class="button..." ...> in this chunk (which is inside seguranca-box)
            // But we must stop at the end of the div. 
            // We can just replace the first `<a ` ... `class="button` ... `>` with `class="button button-whatsapp"` and removing `style="..."`
            
            chunk = chunk.replace(/<a([^>]*?)href="(https:\/\/wa\.me\/[^"]*)"([^>]*?)class="button[^"]*"([^>]*?)>/i, (match, p1, p2, p3, p4) => {
                // p1, p3, p4 contain other attributes like style, target, rel, etc.
                // We want to remove `style="..."` completely.
                let attrs = (p1 + p3 + p4).replace(/style="[^"]*"/gi, '');
                return `<a ${attrs} href="${p2}" class="button button-whatsapp">`;
            });
            
            newContent += 'seguranca-box' + chunk;
        }

        if (newContent !== original) {
            fs.writeFileSync(file, newContent, 'utf8');
            updatedCount++;
            console.log('Updated ' + file);
        }
    }
}
console.log('Total files updated: ' + updatedCount);
