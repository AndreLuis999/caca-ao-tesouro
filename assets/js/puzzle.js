// ==========================================
// LÓGICA DO QUEBRA-CABEÇA (FASE 2)
// ==========================================

let pieces = [];
let selectedPiece = null;
let puzzleSolved = false;
let onPuzzleSolveCallback = null;

// Agora o container é buscado dinamicamente para evitar erro de inicialização
function getPuzzleContainer() {
    return document.getElementById('puzzle-container');
}

function initPuzzle(imageSrc, callback) {
    const container = getPuzzleContainer();
    if (!container) {
        console.error("Erro: puzzle-container não encontrado no DOM.");
        return;
    }
    
    onPuzzleSolveCallback = callback;
    container.innerHTML = '';
    pieces = [];
    selectedPiece = null;
    puzzleSolved = false;
    
    // Cria array com posições corretas [0 a 15]
    let positions = [];
    for (let i = 0; i < 16; i++) {
        positions.push(i);
    }
    
    // Embaralha as posições
    positions.sort(() => Math.random() - 0.5);
    
    // Para facilitar testes, vamos garantir que não está resolvido logo de cara
    if (isSolved(positions)) {
        let temp = positions[0];
        positions[0] = positions[1];
        positions[1] = temp;
    }

    // Cria as 16 divs
    for (let i = 0; i < 16; i++) {
        const piece = document.createElement('div');
        piece.classList.add('puzzle-piece');
        piece.style.backgroundImage = `url("${imageSrc}")`;
        
        // Atributo data-correct guarda a posição real que essa peça DEVERIA estar
        const correctPos = positions[i];
        piece.dataset.correct = correctPos;
        piece.dataset.current = i; // Posição atual no grid
        
        // Calcula o background-position baseado na posição correta da imagem
        updateBackgroundPosition(piece, correctPos);
        
        piece.addEventListener('click', () => handlePieceClick(piece));
        
        container.appendChild(piece);
        pieces.push(piece);
    }
}

function updateBackgroundPosition(element, posIndex) {
    // posIndex vai de 0 a 15
    const col = posIndex % 4;
    const row = Math.floor(posIndex / 4);
    
    const xPos = col * (100 / 3);
    const yPos = row * (100 / 3);
    
    element.style.backgroundPosition = `${xPos}% ${yPos}%`;
}

function handlePieceClick(piece) {
    if (puzzleSolved) return;

    if (!selectedPiece) {
        // Seleciona a primeira peça
        selectedPiece = piece;
        piece.classList.add('selected');
    } else {
        // Se clicar na mesma, desmarca
        if (selectedPiece === piece) {
            selectedPiece.classList.remove('selected');
            selectedPiece = null;
            return;
        }

        // Toca as duas peças de lugar
        swapPieces(selectedPiece, piece);
        
        selectedPiece.classList.remove('selected');
        selectedPiece = null;
        
        checkWin();
    }
}

function swapPieces(piece1, piece2) {
    const container = getPuzzleContainer();
    if (!container) return;

    // Troca no DOM
    const dummy = document.createElement('div');
    container.insertBefore(dummy, piece1);
    container.insertBefore(piece1, piece2);
    container.insertBefore(piece2, dummy);
    dummy.remove();
    
    // Atualiza dataset atual
    let tempCurrent = piece1.dataset.current;
    piece1.dataset.current = piece2.dataset.current;
    piece2.dataset.current = tempCurrent;
    
    if (typeof vibratePhone === "function") vibratePhone([20]); // Feedback tátil
}

function checkWin() {
    const container = getPuzzleContainer();
    if (!container) return;

    let won = true;
    const currentPieces = Array.from(container.children);
    
    for (let i = 0; i < currentPieces.length; i++) {
        if (parseInt(currentPieces[i].dataset.correct) !== i) {
            won = false;
            break;
        }
    }
    
    if (won) {
        puzzleSolved = true;
        
        // Remove bordas
        currentPieces.forEach(p => p.style.border = 'none');
        container.style.gap = '0px';
        container.style.border = '2px solid var(--gold)';
        
        if (typeof triggerSuccessFeedback === "function") triggerSuccessFeedback(container);
        
        if (onPuzzleSolveCallback) {
            onPuzzleSolveCallback();
        }
    }
}

function isSolved(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== i) return false;
    }
    return true;
}
