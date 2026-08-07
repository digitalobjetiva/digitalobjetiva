const fs = require('fs');
const path = require('path');

const file = path.join('link-bio', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// 1. Remove the old icons near the logo
const oldIconsRegex = /<!-- Floating Tech Icons \(Left\) -->[\s\S]*?<!-- Logo with Spinning Neon -->/;
html = html.replace(oldIconsRegex, '<!-- Logo with Spinning Neon -->');

// 2. Inject icons inside avatar-showcase
const avatarShowcaseRegex = /<div class="avatar-showcase">/;
const newIconsHtml = `<div class="avatar-showcase">
            <!-- Floating Tech Icons (Left) -->
            <i class="fa-solid fa-laptop-code floating-icon" style="top: 20px; left: 5%; animation-delay: 0s;"></i>
            <i class="fa-solid fa-server floating-icon" style="top: 70px; left: 15%; animation-delay: 1.2s;"></i>
            <i class="fa-solid fa-microchip floating-icon" style="top: 120px; left: 0%; animation-delay: 2.5s;"></i>
            <i class="fa-solid fa-database floating-icon" style="top: 170px; left: 10%; animation-delay: 3.8s;"></i>

            <!-- Floating Tech Icons (Right) -->
            <i class="fa-solid fa-network-wired floating-icon" style="top: 20px; right: 5%; animation-delay: 0.5s;"></i>
            <i class="fa-solid fa-wifi floating-icon" style="top: 70px; right: 15%; animation-delay: 1.7s;"></i>
            <i class="fa-solid fa-code-branch floating-icon" style="top: 120px; right: 0%; animation-delay: 3.1s;"></i>
            <i class="fa-solid fa-cloud floating-icon" style="top: 170px; right: 10%; animation-delay: 4.4s;"></i>`;

html = html.replace(avatarShowcaseRegex, newIconsHtml);

// 3. Make sure the floating icons show up properly with a brighter color since they are near the avatar (card bg might be dark)
html = html.replace(
    /color: rgba\(14, 165, 233, 0\.5\); \/\* Blue matching the aurora \*\//,
    'color: var(--first-color); opacity: 0.7;'
);

fs.writeFileSync(file, html, 'utf8');
console.log('Floating tech icons moved to avatar-showcase successfully.');
