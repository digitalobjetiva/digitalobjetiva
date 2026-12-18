const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

const newDesc = "Perfumes inspirados em grandes grifes, com excelente fixação, entrega rápida para o Brasil e atendimento todos os dias. Referência em Itaguaí para quem busca luxo acessível.";

// Replace in Open Graph tags
html = html.replace(/<meta property="og:description" content="[^"]*">/, \`<meta property="og:description" content="\${newDesc}">\`);
html = html.replace(/<meta property="twitter:description" content="[^"]*">/, \`<meta property="twitter:description" content="\${newDesc}">\`);

// Replace in visible HTML profile title
html = html.replace(/<p class="profile-title">[^<]*<\/p>/, \`<p class="profile-title">\${newDesc}</p>\`);

fs.writeFileSync(file, html, 'utf8');
console.log('DParfum description updated.');
