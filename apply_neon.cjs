const fs = require('fs');

const files = ['sobre-nos.html', 'faq.html'];
const targetRegex = /filter: drop-shadow\(0 15px 25px rgba\(0,0,0,0\.4\)\);/g;
const replacement = `filter: drop-shadow(0 0 15px rgba(14, 165, 233, 0.8)) drop-shadow(0 0 30px rgba(14, 165, 233, 0.5)) drop-shadow(0 0 45px rgba(14, 165, 233, 0.3));`;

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
