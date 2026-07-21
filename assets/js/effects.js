// ==========================================
// EFEITOS VISUAIS E EASTER EGGS
// ==========================================

// --- Gerador de Estrelas (Fundo) ---
function generateStars(elementClass, count, sizeMax, color) {
    const container = document.querySelector(elementClass);
    if (!container) return;
    
    let boxShadows = [];
    for (let i = 0; i < count; i++) {
        const x = Math.floor(Math.random() * window.innerWidth);
        const y = Math.floor(Math.random() * window.innerHeight * 2); // Multiplicado por 2 para animação contínua
        const size = Math.random() * sizeMax;
        boxShadows.push(`${x}px ${y}px ${size}px ${color}`);
    }
    container.style.boxShadow = boxShadows.join(', ');
}

// Cria 3 camadas de estrelas para efeito parallax
window.addEventListener('load', () => {
    generateStars('.stars', 100, 1, '#FFF'); // Estrelas minúsculas e muitas
    generateStars('.stars2', 50, 2, 'rgba(255,255,255,0.8)'); // Estrelas médias
    generateStars('.stars3', 25, 3, 'rgba(212, 175, 55, 0.6)'); // Estrelas douradas raras
});


// --- Sistema de Toasts (Notificações Suaves) ---
function showToast(message) {
    const toast = document.getElementById('toast-message');
    toast.innerText = message;
    toast.classList.remove('hidden');
    
    // Força reflow para aplicar animação
    void toast.offsetWidth;
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 3000);
}


// --- Easter Eggs ---

// 1. Lua
const moon = document.getElementById('easter-egg-moon');
if (moon) {
    moon.addEventListener('click', () => {
        showToast(config.easterEggs.moonClickText);
        vibratePhone([50]);
    });
}

// 2. Coração no rodapé
const footerHeart = document.getElementById('easter-egg-heart');
let heartClickCount = 0;
if (footerHeart) {
    footerHeart.addEventListener('click', () => {
        heartClickCount++;
        if (heartClickCount >= 3) {
            showToast(config.easterEggs.heartClickText);
            createHeartShower(); // Efeito de corações
            vibratePhone([50, 50, 50]);
            heartClickCount = 0;
        }
    });
}


// --- Partículas de Coração (Final) ---
function createHeartShower() {
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('particle', 'heart');
            heart.innerText = '❤️';
            
            // Posição aleatória na largura da tela
            heart.style.left = Math.random() * 100 + 'vw';
            
            // Tamanho e duração aleatórios
            const scale = Math.random() * 1 + 0.5;
            heart.style.transform = `scale(${scale})`;
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's'; // Entre 3 e 5 segundos
            
            document.body.appendChild(heart);
            
            // Limpa o DOM após a animação
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, i * 150); // Lança um coração a cada 150ms
    }
}


// --- Feedback Háptico (Vibration API) ---
function vibratePhone(pattern) {
    if ("vibrate" in navigator) {
        // Ex: vibratePhone([100]) vibra por 100ms
        // vibratePhone([100, 50, 100]) vibra 100ms, pausa 50ms, vibra 100ms
        window.navigator.vibrate(pattern);
    }
}

// Função utilitária para errar uma resposta
function triggerErrorFeedback(element) {
    vibratePhone([50, 50, 50]); // Vibração de erro
    element.classList.add('shake');
    setTimeout(() => {
        element.classList.remove('shake');
    }, 400);
}

// Função utilitária para acertar uma resposta
function triggerSuccessFeedback(element) {
    vibratePhone([100]); // Vibração de sucesso
    element.classList.add('glow-success');
    setTimeout(() => {
        element.classList.remove('glow-success');
    }, 1500);
    
    // Pequena explosão de brilho dourado
    createGoldParticles(element);
}

// Partículas douradas para pequenos sucessos
function createGoldParticles(element) {
    const rect = element.getBoundingClientRect();
    const count = 10;
    
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        
        // Inicia do centro do elemento
        p.style.left = rect.left + rect.width / 2 + 'px';
        p.style.top = rect.top + rect.height / 2 + 'px';
        
        // Direção aleatória (simulada via variáveis CSS ou keyframes)
        const xForce = (Math.random() - 0.5) * 100;
        const yForce = (Math.random() - 0.5) * 100 - 50; // Tendência para cima
        
        p.animate([
            { transform: 'translate(0,0) scale(1)', opacity: 1 },
            { transform: `translate(${xForce}px, ${yForce}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'ease-out',
            fill: 'forwards'
        });
        
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 1500);
    }
}
