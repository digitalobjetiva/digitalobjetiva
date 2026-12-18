const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
let updatedFiles = 0;

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    let changed = false;
    
    // Remove link to Painel (erp.html)
    // Examplo: <a href="erp.html" style="color: inherit; text-decoration: none; opacity: 0.5;">Painel</a>
    const painelRegex = /<a[^>]*href=["']erp\.html["'][^>]*>Painel<\/a>/ig;
    if (painelRegex.test(content)) {
        content = content.replace(painelRegex, '');
        changed = true;
    }
    
    // Remove any links to the blog (blog/ ou blog.html se existir)
    // Exemplo: <li><a href="blog" class="nav_link">Blog</a></li>
    const blogMenuRegex = /<li[^>]*>\s*<a[^>]*href=["']blog\/?["'][^>]*>.*?<\/a>\s*<\/li>/ig;
    if (blogMenuRegex.test(content)) {
        content = content.replace(blogMenuRegex, '');
        changed = true;
    }
    
    // General blog links
    const blogLinkRegex = /<a[^>]*href=["']blog\/?["'][^>]*>.*?<\/a>/ig;
    if (blogLinkRegex.test(content)) {
        content = content.replace(blogLinkRegex, '');
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(f, content, 'utf8');
        updatedFiles++;
    }
});

console.log('Links do painel e blog removidos em', updatedFiles, 'arquivos.');
