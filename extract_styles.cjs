const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
let styles = {};

files.forEach(f => {
    const c = fs.readFileSync(f, 'utf8');
    const m = c.match(/style="([^"]+)"/g);
    if (m) {
        m.forEach(s => {
            styles[s] = (styles[s] || 0) + 1;
        });
    }
});

console.log(Object.entries(styles).sort((a,b) => b[1] - a[1]).slice(0, 15));
