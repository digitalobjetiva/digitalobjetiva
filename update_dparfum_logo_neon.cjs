const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Update to Green
html = html.replace(/--first-color: #0ea5e9;/g, '--first-color: #22c55e;');
html = html.replace(/--first-color-alt: #0284c7;/g, '--first-color-alt: #16a34a;');
html = html.replace(/--first-color-dark: #0284c7;/g, '--first-color-dark: #15803d;');

// Update header aurora (to green instead of blue)
html = html.replace(/rgba\(14,165,233,0\.4\)/g, 'rgba(34,197,94,0.4)'); // 22c55e in rgb is 34,197,94

// Update logo image
html = html.replace(/img\/logo\.png/g, 'img/logo.jpg');

// Ensure logo has circular styling if not already
// The img tag inside .profile-container is:
// <img src="img/logo.png" alt="Profile" style="width: 100%; height: auto; display: block;">
// Let's make it fully circular:
html = html.replace(
    /<img src="img\/logo\.jpg" alt="Profile" style="[^"]*">/,
    '<img src="img/logo.jpg" alt="Profile" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block;">'
);

fs.writeFileSync(file, html, 'utf8');
console.log('Logo and Neon colors updated for DParfum.');
