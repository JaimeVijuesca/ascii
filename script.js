// Funciones principales para la conversión ASCII
let currentTab = 'text';

// Fuentes ASCII para texto
const asciiFonts = {
    standard: {
        'A': [
            '  ###  ',
            ' ## ## ',
            '#######',
            '##   ##',
            '##   ##'
        ],
        'B': [
            '######',
            '##  ##',
            '######',
            '##  ##',
            '######'
        ],
        'C': [
            ' ##### ',
            '##   ##',
            '##     ',
            '##   ##',
            ' ##### '
        ],
        'D': [
            '######',
            '##  ##',
            '##  ##',
            '##  ##',
            '######'
        ],
        'E': [
            '#######',
            '##     ',
            '#####  ',
            '##     ',
            '#######'
        ],
        'F': [
            '#######',
            '##     ',
            '#####  ',
            '##     ',
            '##     '
        ],
        'G': [
            ' ##### ',
            '##   ##',
            '## ### ',
            '##  ###',
            ' ##### '
        ],
        'H': [
            '##   ##',
            '##   ##',
            '#######',
            '##   ##',
            '##   ##'
        ],
        'I': [
            '#######',
            '  ###  ',
            '  ###  ',
            '  ###  ',
            '#######'
        ],
        'J': [
            '#######',
            '   ### ',
            '   ### ',
            '## ### ',
            ' ##### '
        ],
        'K': [
            '##  ###',
            '## ### ',
            '##### ',
            '## ### ',
            '##  ###'
        ],
        'L': [
            '##     ',
            '##     ',
            '##     ',
            '##     ',
            '#######'
        ],
        'M': [
            '##   ##',
            '### ###',
            '#######',
            '## # ##',
            '##   ##'
        ],
        'N': [
            '##   ##',
            '###  ##',
            '#### ##',
            '## ####',
            '##  ###'
        ],
        'O': [
            ' ##### ',
            '##   ##',
            '##   ##',
            '##   ##',
            ' ##### '
        ],
        'P': [
            '######',
            '##  ##',
            '######',
            '##    ',
            '##    '
        ],
        'Q': [
            ' ##### ',
            '##   ##',
            '##   ##',
            '## ####',
            ' ######'
        ],
        'R': [
            '######',
            '##  ##',
            '######',
            '## ### ',
            '##  ###'
        ],
        'S': [
            ' ##### ',
            '##   ##',
            ' ##### ',
            '##   ##',
            ' ##### '
        ],
        'T': [
            '#######',
            '  ###  ',
            '  ###  ',
            '  ###  ',
            '  ###  '
        ],
        'U': [
            '##   ##',
            '##   ##',
            '##   ##',
            '##   ##',
            ' ##### '
        ],
        'V': [
            '##   ##',
            '##   ##',
            '##   ##',
            ' ## ## ',
            '  ###  '
        ],
        'W': [
            '##   ##',
            '##   ##',
            '## # ##',
            '#######',
            '### ###'
        ],
        'X': [
            '##   ##',
            ' ## ## ',
            '  ###  ',
            ' ## ## ',
            '##   ##'
        ],
        'Y': [
            '##   ##',
            ' ## ## ',
            '  ###  ',
            '  ###  ',
            '  ###  '
        ],
        'Z': [
            '#######',
            '   ### ',
            '  ###  ',
            ' ###   ',
            '#######'
        ],
        ' ': [
            '       ',
            '       ',
            '       ',
            '       ',
            '       '
        ],
        '♥': [
            ' ## ## ',
            '#######',
            ' ##### ',
            '  ###  ',
            '   #   '
        ]
    },
    big: {
        'A': [
            '    ███    ',
            '   █████   ',
            '  ███████  ',
            ' ███   ███ ',
            '███████████',
            '███     ███',
            '███     ███'
        ],
        'M': [
            '███     ███',
            '████   ████',
            '██████ ████',
            '███████████',
            '███ ███ ███',
            '███  █  ███',
            '███     ███'
        ],
        'O': [
            '  ███████  ',
            ' █████████ ',
            '███     ███',
            '███     ███',
            '███     ███',
            ' █████████ ',
            '  ███████  '
        ],
        'R': [
            '███████████',
            '███     ███',
            '███     ███',
            '███████████',
            '███████    ',
            '███  ███   ',
            '███   ████ '
        ],
        ' ': [
            '           ',
            '           ',
            '           ',
            '           ',
            '           ',
            '           ',
            '           '
        ],
        '♥': [
            '  ███ ███  ',
            ' ████████ ',
            '███████████',
            ' █████████ ',
            '  ███████  ',
            '   █████   ',
            '    ███    '
        ]
    }
};

// Conjuntos de caracteres para imágenes
const charSets = {
    standard: '@%#*+=-:. ',
    simple: '█▓▒░ ',
    detailed: '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,"^`\'. '
};

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    addRomanticEffects();
});

function initializeApp() {
    // Event listeners para tabs
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.textContent.includes('Texto') ? 'text' : 'image';
            switchTab(tabName);
        });
    });

    // Event listeners para conversión de texto
    document.getElementById('convert-text-btn').addEventListener('click', convertTextToAscii);
    document.getElementById('text-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            convertTextToAscii();
        }
    });

    // Event listeners para conversión de imagen
    document.getElementById('convert-image-btn').addEventListener('click', convertImageToAscii);
    document.getElementById('image-input').addEventListener('change', handleImageUpload);

    // Event listeners para sliders
    document.getElementById('width-slider').addEventListener('input', updateSliderValue);
    document.getElementById('contrast-slider').addEventListener('input', updateSliderValue);

    // Inicializar valores de sliders
    updateSliderValue();
}

function addRomanticEffects() {
    // Agregar corazones flotantes
    const hearts = ['💕', '💖', '💝', '🌹', '✨'];
    for(let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 3 + 's';
        document.body.appendChild(heart);
    }

    // Agregar mensaje de amor sutil
    const loveMessage = document.createElement('div');
    loveMessage.className = 'love-message';
    loveMessage.innerHTML = 'Hecho con 💕 para ti';
    document.body.appendChild(loveMessage);
}

function switchTab(tabName) {
    currentTab = tabName;
    
    // Actualizar botones de tab
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Actualizar contenido de tabs
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    if (tabName === 'text') {
        document.querySelector('.tab-button:first-child').classList.add('active');
        document.getElementById('text-tab').classList.add('active');
    } else {
        document.querySelector('.tab-button:last-child').classList.add('active');
        document.getElementById('image-tab').classList.add('active');
    }
}

function convertTextToAscii() {
    const text = document.getElementById('text-input').value.toUpperCase();
    const fontType = document.getElementById('font-select').value;
    const output = document.getElementById('text-output');
    
    if (!text.trim()) {
        output.textContent = '💕 Escribe algo romántico para tu amor 💕';
        return;
    }

    let result = '';
    const font = fontType === 'big' ? asciiFonts.big : asciiFonts.standard;
    const height = font['A'].length;
    
    // Agregar corazones decorativos
    result += '💖'.repeat(Math.min(text.length * 3, 20)) + '\n\n';
    
    for (let row = 0; row < height; row++) {
        let line = '';
        for (let char of text) {
            if (font[char]) {
                line += font[char][row] + '  ';
            } else {
                line += font[' '][row] + '  ';
            }
        }
        result += line + '\n';
    }
    
    result += '\n' + '💖'.repeat(Math.min(text.length * 3, 20));
    
    // Agregar mensaje romántico personalizado
    const romanticMessages = [
        '\n\n✨ Para la persona más especial del mundo ✨',
        '\n\n🌹 Eres mi inspiración diaria 🌹',
        '\n\n💕 Cada día contigo es perfecto 💕',
        '\n\n🌟 Eres mi estrella más brillante 🌟',
        '\n\n💝 Mi corazón late solo por ti 💝'
    ];
    
    result += romanticMessages[Math.floor(Math.random() * romanticMessages.length)];
    
    output.textContent = result;
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            displayPreview(img);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function displayPreview(img) {
    const previewImg = document.getElementById('preview-image');
    previewImg.src = img.src;
    previewImg.style.display = 'block';
}

function convertImageToAscii() {
    const previewImg = document.getElementById('preview-image');
    const output = document.getElementById('image-output');
    
    if (!previewImg.src) {
        output.textContent = '💕 Por favor selecciona una imagen de ustedes dos 💕';
        return;
    }
    
    const canvas = document.getElementById('preview-canvas');
    const ctx = canvas.getContext('2d');
    
    const width = parseInt(document.getElementById('width-slider').value);
    const contrast = parseFloat(document.getElementById('contrast-slider').value);
    const charSet = charSets[document.getElementById('charset-select').value];
    
    const img = new Image();
    img.onload = function() {
        // Calcular dimensiones manteniendo aspecto
        const aspectRatio = img.height / img.width;
        const height = Math.floor(width * aspectRatio * 0.5); // 0.5 para compensar altura de caracteres
        
        canvas.width = width;
        canvas.height = height;
        
        // Dibujar imagen redimensionada
        ctx.drawImage(img, 0, 0, width, height);
        
        // Obtener datos de píxeles
        const imageData = ctx.getImageData(0, 0, width, height);
        const pixels = imageData.data;
        
        let asciiArt = '';
        
        // Agregar marco romántico
        asciiArt += '💖'.repeat(width + 4) + '\n';
        asciiArt += '💖 ' + ' '.repeat(width) + ' 💖\n';
        
        for (let y = 0; y < height; y++) {
            let line = '💖 ';
            for (let x = 0; x < width; x++) {
                const offset = (y * width + x) * 4;
                const r = pixels[offset];
                const g = pixels[offset + 1];
                const b = pixels[offset + 2];
                
                // Convertir a escala de grises
                let gray = Math.floor(0.299 * r + 0.587 * g + 0.114 * b);
                
                // Aplicar contraste
                gray = Math.min(255, Math.max(0, (gray - 128) * contrast + 128));
                
                // Mapear a carácter ASCII
                const charIndex = Math.floor((gray / 255) * (charSet.length - 1));
                line += charSet[charSet.length - 1 - charIndex];
            }
            line += ' 💖';
            asciiArt += line + '\n';
        }
        
        asciiArt += '💖 ' + ' '.repeat(width) + ' 💖\n';
        asciiArt += '💖'.repeat(width + 4);
        
        // Agregar mensaje romántico
        asciiArt += '\n\n🌹 Una imagen vale más que mil palabras, pero mi amor por ti es infinito 🌹';
        
        output.textContent = asciiArt;
    };
    
    img.src = previewImg.src;
}

function updateSliderValue() {
    const widthSlider = document.getElementById('width-slider');
    const contrastSlider = document.getElementById('contrast-slider');
    const widthValue = document.getElementById('width-value');
    const contrastValue = document.getElementById('contrast-value');
    
    if (widthValue) widthValue.textContent = widthSlider.value;
    if (contrastValue) contrastValue.textContent = contrastSlider.value;
}

function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;
    
    if (!text.trim()) {
        showMessage('💕 No hay nada que copiar aún 💕');
        return;
    }
    
    navigator.clipboard.writeText(text).then(() => {
        showMessage('💖 ¡Copiado! Ahora puedes compartir tu arte ASCII 💖');
    }).catch(() => {
        // Fallback para navegadores que no soportan clipboard API
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showMessage('💖 ¡Copiado! Ahora puedes compartir tu arte ASCII 💖');
    });
}

function showMessage(message) {
    // Crear elemento de mensaje
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ff9a9e, #fad0c4);
        color: white;
        padding: 20px 40px;
        border-radius: 25px;
        font-size: 1.2rem;
        font-weight: bold;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: fadeIn 0.3s ease-in;
    `;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 300);
    }, 3000);
}

// Agregar efectos especiales al hacer clic
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON') {
        createHeartEffect(e.clientX, e.clientY);
    }
});

function createHeartEffect(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        font-size: 20px;
        animation: heartFloat 2s ease-out forwards;
        z-index: 1000;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        document.body.removeChild(heart);
    }, 2000);
}

// Agregar animación CSS para el efecto de corazón
const style = document.createElement('style');
style.textContent = `
    @keyframes heartFloat {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) scale(0.5);
            opacity: 0;
        }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);