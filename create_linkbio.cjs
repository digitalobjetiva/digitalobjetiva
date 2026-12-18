const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const dir = 'link-bio';
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

// Create firebase.json
const firebaseJson = {
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
};
fs.writeFileSync(path.join(dir, 'firebase.json'), JSON.stringify(firebaseJson, null, 2));

// Create .firebaserc
const firebaserc = {
  "projects": {
    "default": "clicaaqui-do"
  }
};
fs.writeFileSync(path.join(dir, '.firebaserc'), JSON.stringify(firebaserc, null, 2));

// Copy images
const imgDir = path.join(dir, 'img');
if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir);

try {
    fs.copyFileSync('img/avatar-thiago.png', path.join(imgDir, 'avatar-thiago.png'));
    fs.copyFileSync('Logo/Digital Objetiva Branco.png', path.join(imgDir, 'logo.png'));
} catch (e) {
    console.error('Error copying images:', e);
}

// Create index.html
const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Links | Digital Objetiva</title>
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --first-color: #0ea5e9;
            --first-color-dark: #0284c7;
            --title-color: #f8fafc;
            --text-color: #94a3b8;
            --body-color: #0f172a;
            --container-color: #1e293b;
            --premium-border: rgba(255, 255, 255, 0.1);
        }
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Poppins', sans-serif;
            background-color: var(--body-color);
            color: var(--text-color);
            display: flex;
            justify-content: center;
            min-height: 100vh;
            padding: 2rem 1rem;
            position: relative;
            overflow-x: hidden;
        }
        /* Background Glow */
        .bg-glow {
            position: absolute;
            top: -100px;
            left: 50%;
            transform: translateX(-50%);
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, rgba(14,165,233,0.15) 0%, rgba(15,23,42,0) 70%);
            z-index: 0;
        }
        .container {
            max-width: 450px;
            width: 100%;
            z-index: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        .logo {
            width: 220px;
            margin-bottom: 2rem;
            filter: drop-shadow(0 5px 15px rgba(14,165,233,0.3));
        }
        .avatar-container {
            position: relative;
            margin-bottom: 2.5rem;
        }
        .avatar {
            height: 160px;
            border-radius: 50%;
            border: 4px solid var(--container-color);
            box-shadow: 0 0 20px rgba(14, 165, 233, 0.5), 0 0 40px rgba(14, 165, 233, 0.3);
            object-fit: cover;
            background: var(--container-color);
        }
        .badge {
            position: absolute;
            bottom: 5px;
            right: 0;
            background: var(--first-color);
            color: white;
            width: 35px;
            height: 35px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            border: 3px solid var(--container-color);
        }
        .title {
            color: var(--title-color);
            font-family: 'Montserrat', sans-serif;
            font-weight: 700;
            font-size: 1.4rem;
            margin-bottom: 0.5rem;
            text-align: center;
        }
        .subtitle {
            font-size: 0.9rem;
            margin-bottom: 2.5rem;
            text-align: center;
        }
        .links-container {
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
            width: 100%;
        }
        .link-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            width: 100%;
            padding: 1rem;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid var(--premium-border);
            border-radius: 12px;
            color: var(--title-color);
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
            position: relative;
            overflow: hidden;
        }
        .link-btn i {
            font-size: 1.4rem;
        }
        .link-btn:hover {
            transform: translateY(-3px);
            background: rgba(14, 165, 233, 0.1);
            border-color: var(--first-color);
            box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }
        .link-whatsapp {
            background: linear-gradient(90deg, #10b981 0%, #059669 100%);
            border: none;
            box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2);
        }
        .link-whatsapp:hover {
            background: linear-gradient(90deg, #059669 0%, #047857 100%);
            border: none;
            box-shadow: 0 15px 30px rgba(16, 185, 129, 0.4);
        }
        .footer {
            margin-top: 4rem;
            font-size: 0.8rem;
            opacity: 0.6;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="bg-glow"></div>
    <div class="container">
        <!-- Logo -->
        <img src="img/logo.png" alt="Digital Objetiva" class="logo">
        
        <!-- Avatar -->
        <div class="avatar-container">
            <!-- Full body avatar is wide, let's use it properly without 50% border radius if it's full body -->
            <img src="img/avatar-thiago.png" alt="Thiago Avatar" style="height: 180px; filter: drop-shadow(0 0 15px rgba(14, 165, 233, 0.8));">
        </div>

        <h1 class="title">Thiago | Digital Objetiva</h1>
        <p class="subtitle">Especialista em Suporte de TI & Soluções Digitais</p>

        <!-- Links -->
        <div class="links-container">
            <a href="https://www.digitalobjetiva.shop/" class="link-btn">
                <i class="fa-solid fa-globe"></i> Nosso Site Oficial
            </a>
            <a href="https://wa.me/5521970707616" class="link-btn link-whatsapp">
                <i class="fa-brands fa-whatsapp"></i> Falar no WhatsApp
            </a>
            <a href="https://www.digitalobjetiva.shop/curriculoclick.html" class="link-btn">
                <i class="fa-solid fa-file-signature"></i> CurrículoClick
            </a>
            <a href="#" class="link-btn">
                <i class="fa-brands fa-facebook"></i> Perfil no Facebook
            </a>
            <a href="#" class="link-btn">
                <i class="fa-brands fa-youtube"></i> Canal no YouTube
            </a>
        </div>

        <div class="footer">
            &copy; 2026 Digital Objetiva. Todos os direitos reservados.
        </div>
    </div>
</body>
</html>`;

fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
console.log('Project link-bio created successfully!');
