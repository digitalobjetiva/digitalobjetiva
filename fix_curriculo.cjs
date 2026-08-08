const fs = require('fs');
let c = fs.readFileSync('curriculoclick.html', 'utf8');
c = c.replace(/"@type": "SoftwareApplication",\s*"name": "Curr.*?",/, '"@type": "SoftwareApplication",\n      "name": "CurrículoClick",\n      "image": "https://digitalobjetiva.shop/Logo/logodo.png",');
fs.writeFileSync('curriculoclick.html', c, 'utf8');
console.log('Fixed curriculoclick.html');
