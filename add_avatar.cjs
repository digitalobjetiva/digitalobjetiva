const fs = require('fs');

const files = ['sobre-nos.html', 'faq.html'];
const targetRegex = /<i class="fa-solid fa-rocket"[^>]*><\/i>/g;
const replacement = `<img src="img/avatar-suporte.png" alt="Thiago - Avatar Digital Objetiva" style="height: 180px; width: auto; margin-bottom: 1rem; filter: drop-shadow(0 15px 25px rgba(0,0,0,0.4));">`;

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        if (targetRegex.test(content)) {
            content = content.replace(targetRegex, replacement);
            fs.writeFileSync(file, content, 'utf8');
            console.log(`Updated ${file}`);
        } else {
            console.log(`Icon not found in ${file}`);
        }
    } else {
        console.log(`${file} does not exist`);
    }
});
