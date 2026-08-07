const fs = require('fs');
const path = require('path');

const indexFile = path.join('link-bio', 'index.html');
let html = fs.readFileSync(indexFile, 'utf8');

html = html.replace(/calicaevem/g, 'clicaevem');

fs.writeFileSync(indexFile, html, 'utf8');

const rcFile = path.join('link-bio', '.firebaserc');
let rc = fs.readFileSync(rcFile, 'utf8');

rc = rc.replace(/calicaevem/g, 'clicaevem');

fs.writeFileSync(rcFile, rc, 'utf8');
console.log('URLs updated to clicaevem.');
