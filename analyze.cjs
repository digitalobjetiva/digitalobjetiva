const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
let seoIssues = [];
let layoutIssues = [];

files.forEach(f => {
    const c = fs.readFileSync(f, 'utf8');
    
    // SEO
    if (!/<title>.*<\/title>/i.test(c)) seoIssues.push(`${f} missing title`);
    if (!/<meta name="description"/i.test(c)) seoIssues.push(`${f} missing meta description`);
    if (!/<link rel="canonical"/i.test(c)) seoIssues.push(`${f} missing canonical link`);
    
    // Layout & Structure
    if (c.includes('style="')) layoutIssues.push(`${f} contains inline styles`);
    if (!c.includes('<nav')) layoutIssues.push(`${f} missing <nav>`);
    if (!c.includes('<footer')) layoutIssues.push(`${f} missing <footer>`);
});

console.log('--- SEO Issues ---');
console.log(seoIssues.slice(0, 10)); // limit output
console.log(`Total SEO issues: ${seoIssues.length}`);

console.log('\\n--- Layout/Structure Issues ---');
console.log(layoutIssues.slice(0, 10));
console.log(`Total Layout issues: ${layoutIssues.length}`);

// Check CSS size
const css = fs.readFileSync('style.css', 'utf8');
console.log(`\\nCSS lines: ${css.split('\\n').length}`);
