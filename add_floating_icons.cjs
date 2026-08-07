const fs = require('fs');
const path = require('path');

const file = path.join('link-bio', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Add body overflow-x hidden just in case
html = html.replace('body {', 'body {\n            overflow-x: hidden;');

// CSS
const cssInjection = `
        /* Floating Tech Icons */
        .floating-icon {
            position: absolute;
            color: rgba(14, 165, 233, 0.5); /* Blue matching the aurora */
            font-size: 1.5rem;
            animation: floatUpDown 5s ease-in-out infinite alternate;
            z-index: 1;
            filter: drop-shadow(0 0 5px rgba(14, 165, 233, 0.3));
        }
        
        @keyframes floatUpDown {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(-25px) rotate(5deg); }
        }
`;
html = html.replace('</style>', cssInjection + '\n    </style>');

// HTML
const htmlInjection = `
        <!-- Floating Tech Icons (Left) -->
        <i class="fa-solid fa-laptop-code floating-icon" style="top: 10px; left: 15%; animation-delay: 0s;"></i>
        <i class="fa-solid fa-server floating-icon" style="top: 60px; left: 0%; animation-delay: 1.2s;"></i>
        <i class="fa-solid fa-microchip floating-icon" style="top: 110px; left: 15%; animation-delay: 2.5s;"></i>
        <i class="fa-solid fa-database floating-icon" style="top: 160px; left: 0%; animation-delay: 3.8s;"></i>

        <!-- Floating Tech Icons (Right) -->
        <i class="fa-solid fa-network-wired floating-icon" style="top: 10px; right: 15%; animation-delay: 0.5s;"></i>
        <i class="fa-solid fa-wifi floating-icon" style="top: 60px; right: 0%; animation-delay: 1.7s;"></i>
        <i class="fa-solid fa-code-branch floating-icon" style="top: 110px; right: 15%; animation-delay: 3.1s;"></i>
        <i class="fa-solid fa-cloud floating-icon" style="top: 160px; right: 0%; animation-delay: 4.4s;"></i>

        <!-- Logo with Spinning Neon -->`;

html = html.replace('<!-- Logo with Spinning Neon -->', htmlInjection);

fs.writeFileSync(file, html, 'utf8');
console.log('Floating tech icons added successfully.');
