const fs = require('fs');

const files = ['sobre-nos.html', 'faq.html'];
const targetRegex = /<img src="img\/avatar-thiago\.png"[^>]*>/g;
const replacement = `<div style="position: relative; display: inline-block; margin-bottom: 1rem; margin-top: -1rem;">
                            <img src="img/avatar-thiago.png" alt="Thiago - Avatar Digital Objetiva" style="height: 280px; width: auto; filter: drop-shadow(0 15px 25px rgba(0,0,0,0.4)); display: block;">
                            <div style="position: absolute; bottom: 10%; right: -20px; background: var(--container-color); border: 1px solid var(--first-color); border-radius: 50%; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; box-shadow: 0 5px 15px rgba(14, 165, 233, 0.3);">
                                <i class="fa-solid fa-rocket" style="font-size: 1.8rem; color: var(--first-color);"></i>
                            </div>
                        </div>`;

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
