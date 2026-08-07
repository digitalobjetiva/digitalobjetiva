const fs = require('fs');
const path = require('path');

const file = path.join('link-bio', 'index.html');
let html = fs.readFileSync(file, 'utf8');

// 1. Remove the glassmorphism card from the avatar showcase
html = html.replace(/class="avatar-showcase"/g, 'class="avatar-showcase-no-box"');

// 2. Change the pill-btn styles to match the site's `.button`
const targetCSS = /\.pill-btn \{[\s\S]*?\}\s*body\.dark-mode \.pill-btn \{[\s\S]*?\}\s*\.pill-btn:hover \{[\s\S]*?\}\s*\.pill-btn\.highlight \{[\s\S]*?\}\s*\.pill-btn\.highlight:hover \{[\s\S]*?\}\s*\.pill-btn\.whatsapp \{[\s\S]*?\}\s*\.pill-btn\.whatsapp:hover \{[\s\S]*?\}/g;

const newButtonCSS = `.pill-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 1rem 1.5rem;
            background: linear-gradient(135deg, #0ea5e9, #0284c7);
            border-radius: 50px;
            color: #fff;
            text-decoration: none;
            font-family: 'Inter', 'Poppins', sans-serif;
            font-weight: 600;
            font-size: 1rem;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(14, 165, 233, 0.3);
            border: none;
            gap: 12px;
        }

        .pill-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(14, 165, 233, 0.5);
            background: linear-gradient(135deg, #0284c7, #0ea5e9);
        }

        .pill-btn.whatsapp {
            background: linear-gradient(135deg, #10b981, #059669);
            box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
        }

        .pill-btn.whatsapp:hover {
            background: linear-gradient(135deg, #059669, #10b981);
            box-shadow: 0 8px 25px rgba(16, 185, 129, 0.5);
        }

        .btn-left {
            display: flex;
            align-items: center;
            gap: 12px;
            width: 100%;
            justify-content: center;
        }

        .pill-btn i.arrow {
            display: none; /* Hide the arrow if it doesn't match the site style */
        }
        
        .avatar-showcase-no-box {
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: flex-end;
            margin-bottom: 2.5rem;
            position: relative;
        }`;

html = html.replace(targetCSS, newButtonCSS);

fs.writeFileSync(file, html, 'utf8');
console.log('Styles updated.');
