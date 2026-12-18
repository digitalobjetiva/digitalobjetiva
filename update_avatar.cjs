const fs = require('fs');

const files = ['sobre-nos.html', 'faq.html'];
const targetRegex = /img\/avatar-suporte\.png/g;
const replacement = `img/avatar-thiago.png`;

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        if (targetRegex.test(content)) {
            content = content.replace(targetRegex, replacement);
            fs.writeFileSync(file, content, 'utf8');
            console.log(`Updated ${file}`);
        } else {
            console.log(`String not found in ${file}`);
        }
    } else {
        console.log(`${file} does not exist`);
    }
});
