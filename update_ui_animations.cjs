const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// 1. Remove background from body
html = html.replace(
    /<body style="background-image: url\('img\/bg-perfume.png'\); background-size: cover; background-position: center; background-attachment: fixed; background-color: #e8f5e9;">/,
    '<body style="background-color: #e8f5e9;">'
);

// 2. Add body::before and animation keyframes to CSS
const cssInjection = `
        body::before {
            content: "";
            position: fixed;
            top: -10%; left: -10%; right: -10%; bottom: -10%;
            background-image: url('img/bg-perfume.png');
            background-size: cover;
            background-position: center;
            z-index: -1;
            animation: floatFlowers 20s ease-in-out infinite alternate;
        }

        @keyframes floatFlowers {
            0% { transform: scale(1) translate(0, 0); }
            50% { transform: scale(1.02) translate(-15px, 10px); }
            100% { transform: scale(1.05) translate(10px, -15px); }
        }
`;
html = html.replace('</style>', cssInjection + '\n    </style>');

// 3. Increase profile-container size from 100px to 130px
html = html.replace(/width: 100px;/g, 'width: 130px;');
html = html.replace(/height: 100px;/g, 'height: 130px;');

// 4. Update the neon border for profile-container::before
// Remove the inner blue circle (profile-container::after) and adjust the before ring.
html = html.replace(/\.profile-container::after\s*{[^}]*}/, '');

html = html.replace(
    /background: conic-gradient\(from 0deg, transparent 0%, transparent 40%, var\(--first-color\) 100%\);/,
    'background: conic-gradient(from 0deg, transparent 0%, transparent 70%, var(--first-color) 100%);'
);
// Make the neon border even thicker on the outside and apply drop-shadow to it for glow
html = html.replace(/inset: -8px;/, 'inset: -6px; filter: drop-shadow(0 0 10px var(--first-color));');

fs.writeFileSync(file, html, 'utf8');
console.log('UI Updated: Logo size, Neon, and Animated Background.');
