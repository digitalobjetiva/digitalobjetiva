const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// The issue is visited states overriding the background or color.
// I will just add a new CSS block at the end to explicitly enforce :visited and :active states.
const fixCss = `
        /* Enforce states to prevent darkening on visited links */
        a.pill-btn:visited, a.pill-btn:active, a.pill-btn:focus {
            background: linear-gradient(135deg, var(--first-color) 0%, #a5d6a7 100%) !important;
            color: #ffffff !important;
        }

        a.whatsapp-btn:visited, a.whatsapp-btn:active, a.whatsapp-btn:focus {
            background: linear-gradient(135deg, #128C7E 0%, #25D366 100%) !important;
            color: #ffffff !important;
        }
`;

html = html.replace('</style>', fixCss + '\n    </style>');

fs.writeFileSync(file, html, 'utf8');
console.log('Button visited states fixed.');
