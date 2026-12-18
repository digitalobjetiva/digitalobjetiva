const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// 1. Inject CSS
const cssInjection = `
        /* Falling Petals Effect */
        #petals-container {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            pointer-events: none;
            z-index: 1; /* Behind the main content (z-index 10) but above background */
            overflow: hidden;
        }

        .petal {
            position: absolute;
            background: rgba(255, 255, 255, 0.85);
            /* Shape of a petal */
            border-radius: 150px 0px 150px 0px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.05);
            animation-name: fall, sway;
            animation-timing-function: linear, ease-in-out;
            animation-iteration-count: infinite, infinite;
            animation-direction: normal, alternate;
        }

        @keyframes fall {
            0% { top: -10%; }
            100% { top: 110%; }
        }

        @keyframes sway {
            0% { transform: translateX(0px) rotate(0deg); }
            100% { transform: translateX(40px) rotate(90deg); }
        }
`;
html = html.replace('</style>', cssInjection + '\n    </style>');

// Make sure container has high z-index so petals go behind it
html = html.replace('<div class="container">', '<div class="container" style="z-index: 10; position: relative;">');

// 2. Inject JS at the end of body
const jsInjection = `
    <!-- Petals Script -->
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const petalContainer = document.createElement('div');
            petalContainer.id = 'petals-container';
            // Insert before the main app or container so it is layered correctly
            document.body.prepend(petalContainer);

            function createPetal() {
                const petal = document.createElement('div');
                petal.classList.add('petal');
                
                // Randomize properties
                const size = Math.random() * 12 + 12; // 12px to 24px
                petal.style.width = size + 'px';
                petal.style.height = size + 'px';
                
                petal.style.left = Math.random() * 100 + 'vw';
                
                const fallDuration = Math.random() * 6 + 6; // 6s to 12s
                const swayDuration = Math.random() * 3 + 2; // 2s to 5s
                
                petal.style.animationDuration = fallDuration + 's, ' + swayDuration + 's';
                
                petalContainer.appendChild(petal);
                
                // Remove petal after it falls to prevent memory leak
                setTimeout(() => {
                    petal.remove();
                }, fallDuration * 1000);
            }

            // Create initial batch of petals so the screen isn't empty
            for (let i = 0; i < 15; i++) {
                setTimeout(createPetal, Math.random() * 5000);
            }

            // Continuously create new petals
            setInterval(createPetal, 400);
        });
    </script>
`;

html = html.replace('</body>', jsInjection + '\n</body>');

fs.writeFileSync(file, html, 'utf8');
console.log('Falling petals effect added to index.html');
