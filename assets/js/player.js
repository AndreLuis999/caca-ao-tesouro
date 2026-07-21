// ==========================================
// PLAYER PREMIUM — Componente Desacoplado
// ==========================================

(function () {
    'use strict';

    // --- Referências DOM ---
    const player = document.getElementById('premium-player');
    const audio = document.getElementById('player-audio');
    const btnPlay = document.getElementById('player-btn-play');
    const btnMinimize = document.getElementById('player-btn-minimize');
    const timeCurrent = document.getElementById('player-time-current');
    const timeTotal = document.getElementById('player-time-total');
    const progressBg = document.getElementById('player-progress-bg');
    const progressFill = document.getElementById('player-progress-fill');
    const volumeBg = document.getElementById('player-volume-bg');
    const volumeFill = document.getElementById('player-volume-fill');
    const volumeBtn = document.getElementById('player-volume-btn');

    // --- Estado ---
    let isDraggingProgress = false;
    let isDraggingVolume = false;

    // --- Inicialização ---
    function init() {
        // Restaurar volume do localStorage
        const savedVolume = localStorage.getItem('playerVolume_v2');
        audio.volume = savedVolume !== null ? parseFloat(savedVolume) : 0.4;
        updateVolumeUI(audio.volume);

        // Configurar a source da música
        audio.src = config.musicURL;
        audio.loop = true;

        // Eventos
        btnPlay.addEventListener('click', togglePlay);
        btnMinimize.addEventListener('click', toggleMinimize);
        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('loadedmetadata', updateTotalTime);

        // Clique na barra de progresso
        progressBg.addEventListener('mousedown', startProgressDrag);
        progressBg.addEventListener('touchstart', startProgressDrag, { passive: false });
        document.addEventListener('mousemove', onProgressDrag);
        document.addEventListener('touchmove', onProgressDrag, { passive: false });
        document.addEventListener('mouseup', stopProgressDrag);
        document.addEventListener('touchend', stopProgressDrag);

        // Clique na barra de volume
        volumeBg.addEventListener('mousedown', startVolumeDrag);
        volumeBg.addEventListener('touchstart', startVolumeDrag, { passive: false });
        document.addEventListener('mousemove', onVolumeDrag);
        document.addEventListener('touchmove', onVolumeDrag, { passive: false });
        document.addEventListener('mouseup', stopVolumeDrag);
        document.addEventListener('touchend', stopVolumeDrag);

        // Botão de volume (clique simples = mute/unmute)
        volumeBtn.addEventListener('click', toggleMute);

        // Desbloquear áudio no primeiro toque (política do navegador)
        document.body.addEventListener('click', unlockAudio, { once: true });
    }

    // --- Play/Pause ---
    let lastVolume = 0.4;

    function togglePlay() {
        if (audio.paused) {
            audio.play().then(() => {
                player.classList.add('playing');
            }).catch(err => {
                console.warn('Música bloqueada pelo navegador:', err);
                showToast('Toque na tela primeiro para ativar o som.');
            });
        } else {
            audio.pause();
            player.classList.remove('playing');
        }
    }

    // --- Minimizar ---
    function toggleMinimize() {
        player.classList.toggle('minimized');
    }

    // --- Modo Foco (exposto globalmente) ---
    window.playerFocusMode = function (enabled) {
        if (enabled) {
            player.classList.add('focus-mode');
            player.classList.remove('minimized');
        } else {
            player.classList.remove('focus-mode');
        }
    };

    // --- Progresso ---
    function updateProgress() {
        if (isDraggingProgress) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = pct + '%';
        timeCurrent.textContent = formatTime(audio.currentTime);
    }

    function updateTotalTime() {
        timeTotal.textContent = formatTime(audio.duration);
    }

    function startProgressDrag(e) {
        isDraggingProgress = true;
        seekFromEvent(e);
    }

    function onProgressDrag(e) {
        if (!isDraggingProgress) return;
        e.preventDefault();
        seekFromEvent(e);
    }

    function stopProgressDrag() {
        isDraggingProgress = false;
    }

    function seekFromEvent(e) {
        const rect = progressBg.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        let pct = (clientX - rect.left) / rect.width;
        pct = Math.max(0, Math.min(1, pct));
        audio.currentTime = pct * audio.duration;
        progressFill.style.width = (pct * 100) + '%';
        timeCurrent.textContent = formatTime(audio.currentTime);
    }

    // --- Volume ---
    function startVolumeDrag(e) {
        isDraggingVolume = true;
        setVolumeFromEvent(e);
    }

    function onVolumeDrag(e) {
        if (!isDraggingVolume) return;
        e.preventDefault();
        setVolumeFromEvent(e);
    }

    function stopVolumeDrag() {
        isDraggingVolume = false;
    }

    function setVolumeFromEvent(e) {
        const rect = volumeBg.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        let pct = (clientX - rect.left) / rect.width;
        pct = Math.max(0, Math.min(1, pct));
        audio.volume = pct;
        lastVolume = pct;
        updateVolumeUI(pct);
        localStorage.setItem('playerVolume_v2', pct);
    }

    function toggleMute() {
        if (audio.volume > 0) {
            lastVolume = audio.volume;
            audio.volume = 0;
            updateVolumeUI(0);
        } else {
            audio.volume = lastVolume || 0.4;
            updateVolumeUI(audio.volume);
        }
    }

    function updateVolumeUI(vol) {
        volumeFill.style.width = (vol * 100) + '%';
        // Atualizar ícone de volume
        const svgPaths = volumeBtn.querySelectorAll('path');
        if (vol === 0) {
            // Muted icon — hide wave paths
            svgPaths.forEach((p, i) => { if (i > 0) p.style.opacity = '0'; });
        } else {
            svgPaths.forEach(p => { p.style.opacity = '1'; });
        }
    }

    // --- Desbloqueio do Áudio (iOS/Chrome) ---
    function unlockAudio() {
        if (audio.paused && audio.currentTime === 0) {
            audio.play().then(() => {
                audio.pause();
            }).catch(() => { });
        }
    }

    // --- Utilitários ---
    function formatTime(seconds) {
        if (isNaN(seconds) || !isFinite(seconds)) return '00:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
    }

    // --- Iniciar ---
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
