// ==========================================
// CONTROLE DE MÚSICA
// ==========================================

const musicToggle = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

// Inicializa a música com o volume e caminho correto
bgMusic.volume = 0.4; // Volume suave
bgMusic.src = config.musicURL;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.innerHTML = '<span class="icon">♪</span>';
    } else {
        // Tenta tocar (pode ser bloqueado pelo navegador se não houver interação)
        bgMusic.play().then(() => {
            musicToggle.classList.add('playing');
            // Muda ícone para um equalizador simples animado ou apenas texto
            musicToggle.innerHTML = '<span class="icon" style="color:var(--gold);">♫</span>';
        }).catch(err => {
            console.warn("Música bloqueada pelo navegador:", err);
            showToast("Toque na tela primeiro para ativar o som.");
        });
    }
    isPlaying = !isPlaying;
});

// A música precisa de uma primeira interação na tela principal (Intro) para não ser bloqueada no iOS/Chrome
document.body.addEventListener('click', function unlockAudio() {
    // Apenas desbloqueia o contexto de áudio
    if (bgMusic.paused && !isPlaying && bgMusic.currentTime === 0) {
        bgMusic.play().then(() => {
            bgMusic.pause(); // Pausa imediatamente, apenas desbloqueou
        }).catch(e => {});
    }
    document.body.removeEventListener('click', unlockAudio);
}, { once: true });
