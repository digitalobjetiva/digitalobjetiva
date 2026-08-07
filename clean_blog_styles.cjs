const fs = require('fs');

const files = [
    'como-recuperar-senha-govbr.html',
    'por-que-meu-notebook-trava-em-jogos.html',
    'vantagens-curriculo-online.html'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // Remove inline style from h1 section-title
    content = content.replace(/<h1 class="section-title" style="[^"]*">/g, '<h1 class="section-title">');
    
    // Remove inline style from h3
    content = content.replace(/<h3 style="[^"]*">/g, '<h3>');

    // Also the article-content might have hardcoded text-color which is fine, but line-height and max-width are okay for layout.
    // Let's just remove the inline styles that affect typography:
    content = content.replace(/<div class="article-content" style="[^"]*">/g, '<div class="article-content" style="max-width: 800px; margin: 2rem auto;">');
    
    // Ensure section-subtitle has no weird inline styles (it didn't have any, but just in case)
    
    fs.writeFileSync(file, content);
    console.log('Cleaned ' + file);
});
