// ==========================================
// MOTOR DINÂMICO DA APLICAÇÃO (SPA)
// ==========================================

let currentPhase = -1; // -1 é a introdução, 0 a 9 são os desafios
let unlockedFragments = [];
let isProcessing = false; // Máquina de estados para evitar duplicação de eventos
const totalChallenges = config.challenges.length;

document.addEventListener('DOMContentLoaded', () => {
    buildProgressRosary();
    loadProgress();
    initGlobalElements();
});

// --- Gerenciamento de Estado (LocalStorage) ---
function loadProgress() {
    const savedPhase = localStorage.getItem('escapeRoomPhase_v2');
    const savedFragments = localStorage.getItem('escapeRoomFragments_v2');

    if (savedPhase !== null) {
        currentPhase = parseInt(savedPhase);
    }

    if (savedFragments !== null) {
        unlockedFragments = JSON.parse(savedFragments);
    }

    updateProgressBar();
    showPhase(currentPhase);
}

function saveProgress() {
    localStorage.setItem('escapeRoomPhase_v2', currentPhase);
    localStorage.setItem('escapeRoomFragments_v2', JSON.stringify(unlockedFragments));
    updateProgressBar();
}

function updateProgressBar() {
    if (currentPhase < 0) {
        document.getElementById('progress-container').style.display = 'none';
        return;
    }
    document.getElementById('progress-container').style.display = 'block';

    const beads = document.querySelectorAll('.progress-bead');
    beads.forEach((bead, index) => {
        bead.classList.remove('completed', 'current');
        if (index < currentPhase) {
            bead.classList.add('completed');
        } else if (index === currentPhase && currentPhase < totalChallenges) {
            bead.classList.add('current');
        } else if (currentPhase >= totalChallenges) {
            bead.classList.add('completed'); // Todos concluídos
        }
    });
}

function buildProgressRosary() {
    const container = document.getElementById('rosary-progress');
    container.innerHTML = '';
    // Adiciona uma conta para cada desafio
    for (let i = 0; i < totalChallenges; i++) {
        const bead = document.createElement('div');
        bead.className = 'progress-bead';
        container.appendChild(bead);
    }
}

// --- Transição Cinematográfica ---
function transitionToPhase(phaseIndex) {
    const overlay = document.getElementById('transition-overlay');
    overlay.classList.add('blackout');

    setTimeout(() => {
        showPhase(phaseIndex);
        overlay.classList.remove('blackout');
    }, 1000);
}

function nextPhase(fragmentText) {
    if (fragmentText && !unlockedFragments.includes(fragmentText)) {
        unlockedFragments.push(fragmentText);
    }
    currentPhase++;
    saveProgress();
    transitionToPhase(currentPhase);
}


// --- Lógica Principal de Renderização ---
function showPhase(phaseIndex) {
    // Esconder fases estáticas e resetar estado
    isProcessing = false;

    document.getElementById('phase-intro').classList.add('hidden');
    document.getElementById('phase-intro').classList.remove('active');

    const container = document.getElementById('challenge-container');
    container.classList.add('hidden');
    container.classList.remove('active');

    document.getElementById('phase-final').classList.add('hidden');
    document.getElementById('phase-final').classList.remove('active');

    // Lógica de qual tela mostrar
    if (phaseIndex === -1) {
        // Intro
        document.getElementById('phase-intro').classList.remove('hidden');
        setTimeout(() => document.getElementById('phase-intro').classList.add('active'), 50);
    } else if (phaseIndex >= 0 && phaseIndex < totalChallenges) {
        // Desafios Dinâmicos
        renderChallenge(phaseIndex, container);
        container.classList.remove('hidden');
        setTimeout(() => container.classList.add('active'), 50);
    } else {
        // Final
        buildFinalLetter();
        const finalScreen = document.getElementById('phase-final');
        finalScreen.classList.remove('hidden');
        setTimeout(() => finalScreen.classList.add('active'), 50);
    }
}


// --- O MOTOR DOS 10 DESAFIOS ---
function renderChallenge(index, container) {
    container.innerHTML = ''; // Limpa completamente o DOM da fase anterior

    const chal = config.challenges[index];

    const box = document.createElement('div');
    box.className = 'content-box glass-panel challenge-box';

    // Ícone da Fase
    if (chal.icon) {
        const iconDiv = document.createElement('div');
        iconDiv.className = 'challenge-icon';
        iconDiv.innerText = chal.icon;
        box.appendChild(iconDiv);
    }

    // Título e Descrição
    if (chal.title) {
        const title = document.createElement('p');
        title.className = 'question-text';
        title.innerText = chal.title;
        box.appendChild(title);
    }

    if (chal.description) {
        const desc = document.createElement('p');
        desc.className = 'intro-text mt-4 mb-6';
        desc.style.fontSize = '1rem';
        desc.innerText = chal.description;
        box.appendChild(desc);
    }

    // Imagem Opcional (apenas para desafios que não são quebra-cabeça)
    if (chal.image && chal.type !== 'puzzle') {
        const polaroid = document.createElement('div');
        polaroid.className = 'polaroid';
        const img = document.createElement('img');
        img.src = chal.image;
        polaroid.appendChild(img);
        box.appendChild(polaroid);
    }

    // RENDERIZADOR DEDICADO POR TIPO
    if (chal.type === 'puzzle') {
        renderPuzzleChallenge(chal, box, container, index);
        return; // O container já é adicionado dentro de renderPuzzleChallenge após initPuzzle
    } else if (chal.type === 'find_star') {
        renderFindStarChallenge(chal, box);
    } else if (chal.type === 'sequence_clicks') {
        renderSequenceClicksChallenge(chal, box);
    } else {
        // Padrão para todos os demais desafios (múltipla escolha / cartões)
        renderMultipleChoiceChallenge(chal, box);
    }

    // Botão de ajuda se houver dica configurada
    if (chal.hint) {
        const helpBtn = document.createElement('button');
        helpBtn.className = 'help-btn';
        helpBtn.innerText = '💡 Preciso de uma ajuda';
        helpBtn.onclick = () => openHelpModal(chal, index, box);
        box.appendChild(helpBtn);
    }

    container.appendChild(box);
}

// --- RENDERIZADORES DE DESAFIOS ---

function renderPuzzleChallenge(chal, box, container, index) {
    const pzContainer = document.createElement('div');
    pzContainer.id = 'puzzle-container';
    box.appendChild(pzContainer);

    const feedback = createFeedbackElement();
    const btn = createVerifyButton('Continuar', () => {
        if (isProcessing) return;
        isProcessing = true;
        nextPhase(chal.letterFragment);
    });
    btn.classList.add('hidden');

    box.appendChild(feedback);
    box.appendChild(btn);

    // Botão de ajuda para o Quebra-Cabeça
    if (chal.hint) {
        const helpBtn = document.createElement('button');
        helpBtn.className = 'help-btn';
        helpBtn.innerText = '💡 Preciso de uma ajuda';
        helpBtn.onclick = () => openHelpModal(chal, index, box);
        box.appendChild(helpBtn);
    }

    container.appendChild(box);

    // Inicializa o quebra-cabeça 4x4 no DOM
    initPuzzle(chal.image, () => {
        feedback.innerText = chal.successMsg;
        feedback.className = 'feedback-text success mt-4';
        btn.classList.remove('hidden');
    });
}

function renderMultipleChoiceChallenge(chal, box) {
    const feedback = createFeedbackElement();
    const cardsContainer = document.createElement('div');
    cardsContainer.className = 'option-cards-container';

    // Embaralhar as opções a cada renderização
    const optionsToRender = chal.options ? [...chal.options].sort(() => Math.random() - 0.5) : [];

    optionsToRender.forEach(opt => {
        const card = document.createElement('div');
        card.className = 'option-card';

        const content = document.createElement('div');
        content.className = 'option-card-content';

        const icon = document.createElement('span');
        icon.className = 'option-card-icon';
        icon.innerText = typeof opt === 'object' ? (opt.icon || '📍') : '📍';

        const text = document.createElement('p');
        text.className = 'option-card-text';
        text.innerText = typeof opt === 'object' ? opt.text : opt;

        content.appendChild(icon);
        content.appendChild(text);

        const status = document.createElement('div');
        status.className = 'option-card-status';

        card.appendChild(content);
        card.appendChild(status);

        card.onclick = () => {
            if (isProcessing) return;

            const cardText = typeof opt === 'object' ? opt.text : opt;
            const targetAnswer = chal.correctAnswer || chal.answer;

            if (cardText === targetAnswer) {
                isProcessing = true;
                card.classList.add('correct');
                status.innerText = '✓';
                cardsContainer.style.pointerEvents = 'none';
                handleSuccess(feedback, chal.successMsg, null, chal.letterFragment, card);
            } else {
                card.classList.add('incorrect');
                status.innerText = '✕';
                handleError(feedback, chal.errorMsg, card);

                setTimeout(() => {
                    card.classList.remove('incorrect');
                    status.innerText = '';
                }, 700);
            }
        };
        cardsContainer.appendChild(card);
    });

    box.appendChild(cardsContainer);
    box.appendChild(feedback);
}

function renderFindStarChallenge(chal, box) {
    const starContainer = document.createElement('div');
    starContainer.className = 'find-star-container';
    const feedback = createFeedbackElement();

    let numStars = Math.floor(Math.random() * 9) + 12; // 12 a 20
    const correctIndex = Math.floor(Math.random() * numStars);
    
    const placedStars = [];
    const minDistance = 12; // Em %

    for (let i = 0; i < numStars; i++) {
        let x, y;
        let validPosition = false;
        let attempts = 0;

        while (!validPosition && attempts < 100) {
            x = Math.floor(Math.random() * 80 + 10);
            y = Math.floor(Math.random() * 80 + 10);
            validPosition = true;

            for (const p of placedStars) {
                const dx = p.x - x;
                const dy = p.y - y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < minDistance) {
                    validPosition = false;
                    break;
                }
            }
            attempts++;
        }

        if (!validPosition) continue;
        placedStars.push({x, y});

        const star = document.createElement('div');
        star.className = 'fake-star';
        star.innerText = '✨';
        star.style.top = y + '%';
        star.style.left = x + '%';
        
        const size = 0.6 + Math.random() * 1.2;
        star.style.setProperty('--base-scale', size);
        star.style.animationDelay = `${Math.random() * 2}s`;

        if (i === correctIndex) {
            star.classList.add('correct-star');
            star.style.zIndex = '5';
            star.onclick = () => {
                if (isProcessing) return;
                isProcessing = true;
                star.style.animation = 'none';
                star.style.transform = `scale(${size * 2.5})`;
                star.style.zIndex = '10';
                handleSuccess(feedback, chal.successMsg, null, chal.letterFragment, starContainer);
            };
        } else {
            star.style.zIndex = '1';
            star.onclick = () => {
                if (isProcessing) return;
                star.style.textShadow = '0 0 15px rgba(255,255,255,0.8)';
                star.style.transform = `scale(${size * 1.2})`;
                setTimeout(() => { 
                    star.style.textShadow = ''; 
                    star.style.transform = `scale(${size})`;
                }, 500);
            };
        }
        starContainer.appendChild(star);
    }

    box.appendChild(starContainer);
    box.appendChild(feedback);
}

function renderSequenceClicksChallenge(chal, box) {
    const seqContainer = document.createElement('div');
    seqContainer.className = 'sequence-container';
    const feedback = createFeedbackElement();

    let currentStep = 0;
    const shuffledSymbols = [...chal.sequence].sort(() => Math.random() - 0.5);

    shuffledSymbols.forEach(symbol => {
        const btn = document.createElement('button');
        btn.className = 'sequence-btn';
        btn.innerText = symbol;

        btn.onclick = () => {
            if (isProcessing) return;

            if (symbol === chal.sequence[currentStep]) {
                currentStep++;
                btn.classList.add('success-pop');
                btn.style.pointerEvents = 'none';
                btn.style.opacity = '0.6';

                if (currentStep === chal.sequence.length) {
                    isProcessing = true;
                    handleSuccess(feedback, chal.successMsg, null, chal.letterFragment, seqContainer);
                }
            } else {
                currentStep = 0;
                handleError(feedback, chal.errorMsg, seqContainer);
                const allBtns = seqContainer.querySelectorAll('.sequence-btn');
                allBtns.forEach(b => {
                    b.classList.remove('success-pop');
                    b.style.pointerEvents = 'auto';
                    b.style.opacity = '1';
                });
            }
        };
        seqContainer.appendChild(btn);
    });

    box.appendChild(seqContainer);
    box.appendChild(feedback);
}


// --- Funções Auxiliares de Validação ---
function createFeedbackElement() {
    const p = document.createElement('p');
    p.className = 'feedback-text mt-4';
    return p;
}

function createVerifyButton(text, onClick) {
    const btn = document.createElement('button');
    btn.className = 'btn-primary mt-4';
    btn.innerText = text;
    btn.onclick = onClick;
    return btn;
}

function handleSuccess(feedbackEl, msg, btnEl, fragment, shakeEl) {
    feedbackEl.innerText = msg;
    feedbackEl.className = 'feedback-text success mt-4';
    if (shakeEl) triggerSuccessFeedback(shakeEl);

    if (btnEl) {
        btnEl.style.display = 'none';
        btnEl.disabled = true;
    }

    setTimeout(() => {
        nextPhase(fragment);
    }, 2500);
}

function handleError(feedbackEl, msg, shakeEl) {
    feedbackEl.innerText = msg;
    feedbackEl.className = 'feedback-text error mt-4';
    if (shakeEl) triggerErrorFeedback(shakeEl);
}


// --- EVENTOS GLOBAIS ---
function initGlobalElements() {
    document.getElementById('btn-start').addEventListener('click', () => {
        if (isProcessing) return;
        isProcessing = true;
        currentPhase = 0; // BUG FIX: O estado agora é atualizado ANTES da transição
        saveProgress();
        transitionToPhase(0);
    });

    // Eventos da Carta Final
    const btnOpenEnvelope = document.getElementById('btn-open-envelope');
    const envelopeWrapper = document.getElementById('envelope-container');
    const finalLetter = document.getElementById('final-letter');
    const btnCloseJourney = document.getElementById('btn-close-journey');
    const signature = document.querySelector('.letter-signature');

    btnOpenEnvelope.addEventListener('click', () => {
        envelopeWrapper.classList.add('open');
        btnOpenEnvelope.style.display = 'none';

        // Ativar Modo Foco do Player
        if (typeof playerFocusMode === 'function') playerFocusMode(true);

        setTimeout(() => {
            envelopeWrapper.style.display = 'none';
            finalLetter.classList.remove('hidden');
            
            // Mostrar botão Fechar Jornada após revelar a carta
            setTimeout(() => {
                signature.style.opacity = '1';
                btnCloseJourney.classList.remove('hidden');
            }, unlockedFragments.length * 1500 + 1000);
            
        }, 1500); // tempo da animação do envelope
    });

    btnCloseJourney.addEventListener('click', () => {
        // Desativar Modo Foco do Player
        if (typeof playerFocusMode === 'function') playerFocusMode(false);

        // Ocultar a fase final
        document.getElementById('phase-final').classList.remove('active');
        document.getElementById('phase-final').classList.add('hidden');
        
        // Esconder barra de progresso
        document.getElementById('progress-container').style.display = 'none';

        // Mostrar tela de agradecimento
        const thankYou = document.getElementById('phase-thankyou');
        thankYou.classList.remove('hidden');
        setTimeout(() => thankYou.classList.add('active'), 50);
    });

    document.getElementById('btn-final-reward').addEventListener('click', () => {
        showReward();
    });
}


// --- FASE FINAL ---
function buildFinalLetter() {
    const container = document.getElementById('letter-text');
    container.innerHTML = '';

    unlockedFragments.forEach((fragment, index) => {
        if (!fragment) return;
        const p = document.createElement('p');
        p.innerHTML = fragment.replace(/\n/g, '<br>');
        p.style.animationDelay = `${index * 1.5}s`;
        container.appendChild(p);
    });
    
    // Atualizar delay da assinatura
    const signature = document.querySelector('.letter-signature');
    signature.style.animationDelay = `${unlockedFragments.length * 1.5}s`;
}

function showReward() {
    document.getElementById('reward-title').innerText = config.reward.title;
    document.getElementById('reward-desc').innerText = config.reward.description;
    document.getElementById('reward-footer').innerText = config.reward.footer;
    document.getElementById('reward-modal').classList.remove('hidden');
    createHeartShower();
}

// --- SISTEMA DE AJUDA ---
let openedHints = JSON.parse(localStorage.getItem('escapeRoomHints_v2') || '{}');

function openHelpModal(chal, index, challengeBox) {
    const modal = document.getElementById('help-modal');
    const title = document.getElementById('help-modal-title');
    const text = document.getElementById('help-modal-text');
    const buttonsContainer = document.getElementById('help-modal-buttons');
    
    // Mostra o modal
    modal.classList.remove('hidden');
    
    // Função para limpar e renderizar botões
    const renderButtons = (btns) => {
        buttonsContainer.innerHTML = '';
        btns.forEach(b => {
            const btn = document.createElement('button');
            btn.className = b.primary ? 'btn-primary' : 'btn-secondary';
            btn.innerText = b.text;
            btn.onclick = b.action;
            buttonsContainer.appendChild(btn);
        });
    };

    // Estado 4: Aplicar Resposta
    const applyAnswer = () => {
        modal.classList.add('hidden');
        if (isProcessing) return;
        
        // Pega o feedback
        const feedback = challengeBox.querySelector('.feedback-text');
        const targetAnswer = chal.correctAnswer || chal.answer;
        
        isProcessing = true;

        // Destacar o cartão correto se for múltipla escolha (cards)
        const cardsContainer = challengeBox.querySelector('.option-cards-container');
        if (cardsContainer) cardsContainer.style.pointerEvents = 'none';

        const cards = challengeBox.querySelectorAll('.option-card');
        if (cards.length > 0) {
            cards.forEach(card => {
                const textEl = card.querySelector('.option-card-text');
                const statusEl = card.querySelector('.option-card-status');
                if (textEl && textEl.innerText === targetAnswer) {
                    card.classList.add('correct');
                    if (statusEl) statusEl.innerText = '✓';
                }
            });
        }
        
        // Simula o clique na estrela correta se for find_star
        const correctStar = challengeBox.querySelector('.correct-star');
        if (correctStar) {
            correctStar.style.transform = 'scale(2.5)';
        }

        // Esconde botões de ação do card (para evitar clique duplo)
        const verifyBtn = challengeBox.querySelector('.btn-primary');
        if (verifyBtn) verifyBtn.style.display = 'none';
        
        handleSuccess(feedback, chal.successMsg, null, chal.letterFragment, challengeBox);
    };

    // Estado 3: Revelar Resposta
    const showAnswer = () => {
        openedHints[index] = 'answer';
        localStorage.setItem('escapeRoomHints_v2', JSON.stringify(openedHints));
        
        title.innerText = "A Resposta";
        let displayAnswer = chal.correctAnswer || chal.answer;
        if (!displayAnswer) {
            if (chal.type === 'puzzle') displayAnswer = "(Pular o quebra-cabeça)";
            else if (chal.type === 'find_star') displayAnswer = "(Encontrar a estrela verdadeira)";
            else displayAnswer = "(Avançar o desafio)";
        }
        
        text.innerHTML = `A resposta correta é:<br><br><strong style="color:var(--gold); font-size:1.2rem;">${displayAnswer}</strong>`;
        
        renderButtons([
            { text: "Usar esta resposta", primary: true, action: applyAnswer }
        ]);
    };

    // Estado 2.5: Confirmação de Revelar Resposta
    const confirmReveal = () => {
        title.innerText = "Tudo bem. ❤️";
        text.innerHTML = "O importante não é acertar todas as respostas, mas lembrar da nossa história.<br><br>Deseja realmente revelar a resposta?";
        renderButtons([
            { text: "Sim, mostrar resposta", primary: true, action: showAnswer },
            { text: "Não, vou tentar sozinho(a)", primary: false, action: () => modal.classList.add('hidden') }
        ]);
    };

    // Estado 2: Mostrar Dica
    const showHint = () => {
        if (openedHints[index] !== 'answer') {
            openedHints[index] = 'hint';
            localStorage.setItem('escapeRoomHints_v2', JSON.stringify(openedHints));
        }
        
        title.innerText = "Uma dica para você";
        text.innerHTML = `<em>"${chal.hint}"</em>`;
        renderButtons([
            { text: "Vou tentar novamente", primary: true, action: () => modal.classList.add('hidden') },
            { text: "Ainda não sei", primary: false, action: confirmReveal }
        ]);
    };

    // Estado 1: Confirmação Inicial (ou pula se já abriu)
    if (openedHints[index] === 'answer') {
        showAnswer();
    } else if (openedHints[index] === 'hint') {
        showHint();
    } else {
        title.innerText = "Tem certeza?";
        text.innerHTML = "Parte dessa jornada é lembrar dos momentos que vivemos juntos. ❤️<br><br>Que tal tentar mais uma vez antes de receber uma dica?";
        renderButtons([
            { text: "Continuar tentando", primary: true, action: () => modal.classList.add('hidden') },
            { text: "Ver uma dica", primary: false, action: showHint }
        ]);
    }
}
