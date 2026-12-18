const fs = require('fs');
const path = require('path');

const file = path.join('dparfum', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// 1. Update the WhatsApp button class and remove inline background so it doesn't clash
html = html.replace(
    /class="pill-btn highlight" style="background-color: #25D366; color: #ffffff;"/,
    'class="pill-btn whatsapp-btn"'
);

// 2. Add gradient to standard buttons and define whatsapp-btn in CSS
const cssInjection = `
        /* New Button Styles */
        .pill-btn {
            background: linear-gradient(135deg, var(--first-color) 0%, #a5d6a7 100%);
            color: #ffffff !important;
            border: none;
            box-shadow: 0 4px 15px rgba(23, 76, 47, 0.2);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .pill-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(23, 76, 47, 0.4);
        }

        .pill-btn i {
            color: #ffffff; /* ensure icons are white */
        }

        /* Specific WhatsApp Button Style */
        .whatsapp-btn {
            background: linear-gradient(135deg, #128C7E 0%, #25D366 100%) !important;
            box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3) !important;
        }
        
        .whatsapp-btn:hover {
            box-shadow: 0 6px 20px rgba(37, 211, 102, 0.5) !important;
        }
`;

// To inject, I need to replace the old .pill-btn background logic or just append it at the end of <style> so it overrides.
html = html.replace('</style>', cssInjection + '\n    </style>');

// In index.html, the original .pill-btn background was var(--first-color)
// Appending to the end of the style block will override it successfully.

fs.writeFileSync(file, html, 'utf8');
console.log('Button gradients updated successfully.');
