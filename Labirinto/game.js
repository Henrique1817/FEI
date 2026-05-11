// Configuração do Canvas
const canvasEl = document.getElementById('gameCanvas');
if (!(canvasEl instanceof HTMLCanvasElement)) {
    throw new Error('Canvas not found');
}
// Este type funciona como um type guard, garantindo que o canvas é um HTMLCanvasElement
 /** @type {HTMLCanvasElement} */
const canvas = canvasEl;

const ctxEl = canvas.getContext('2d');
if (!ctxEl) throw new Error('Context not found');

// Este type funciona como um type guard, garantindo que o contexto é um CanvasRenderingContext2D
/** @type {CanvasRenderingContext2D} */
const ctx = ctxEl;

// Imagens (Sprites)
const imgMuro = new Image();
imgMuro.src = 'Sprites/muro.png';

const imgGrama = new Image();
imgGrama.src = 'Sprites/grama.png';

const imgMato = new Image();
imgMato.src = 'Sprites/mato.png';

const imgStart = new Image();
imgStart.src = 'Sprites/Sem_fundo/start-removebg-preview.png';

const imgEnd = new Image();
imgEnd.src = 'Sprites/Sem_fundo/end-removebg-preview.png';

const compConfigs = [
    // Plantas e arbustos pequenos (1x1 bloco)
    { file: "amazonica-removebg-preview.png", sizeX: 1, sizeY: 1, offY: 0 },
    { file: "arbusto-removebg-preview.png", sizeX: 1, sizeY: 1, offY: 0 },
    { file: "duas_laranjas-removebg-preview.png", sizeX: 1, sizeY: 1, offY: 0 },
    { file: "rosa-removebg-preview.png", sizeX: 1, sizeY: 1, offY: 0 },
    { file: "samambaia-removebg-preview.png", sizeX: 1, sizeY: 1, offY: 0 },
    { file: "tres_laranjas-removebg-preview.png", sizeX: 1, sizeY: 1, offY: 0 },
    
    // Árvores médias (2x2 blocos)
    { file: "arvore_comum-removebg-preview.png", sizeX: 2, sizeY: 2, offY: 1 },
    { file: "pinheiro_medio-1-removebg-preview.png", sizeX: 2, sizeY: 2, offY: 1 },
    
    // Árvores grandes (2x3 blocos)
    { file: "arvore_grande-removebg-preview.png", sizeX: 2, sizeY: 3, offY: 2 },
    { file: "arvore_grande_2-removebg-preview.png", sizeX: 2, sizeY: 3, offY: 2 },
    { file: "pinheiro_grande_2-removebg-preview.png", sizeX: 2, sizeY: 3, offY: 2 }
];

const decorationsConfigs = compConfigs.map(conf => {
    const img = new Image();
    img.src = `Sprites/Sem_fundo/${conf.file}`;
    return { img, sizeX: conf.sizeX, sizeY: conf.sizeY, offY: conf.offY };
});

// ==========================================
// POSICIONAMENTO MANUAL DE DECORAÇÕES
// Se quiser colocar uma árvore num local exato, adicione aqui!
// col: Coluna no grid (Use números negativos para colocar à esquerda do labirinto)
// row: Linha no grid (Use números negativos para colocar acima do labirinto)
// imgIndex: É a posição da imagem na lista "compConfigs" lá em cima. A primeira é a 0, a segunda é a 1, a terceira é a 2...
// ==========================================
const manualDecorations = [
    { col: 4, row: -3, imgIndex: 1 }, // arbusto (índice 1)
    { col: 8, row: -2, imgIndex: 1 }, // arbusto (índice 1)
    { col: 12, row: -2, imgIndex: 7 }, // pinheiro medio (índice 7)
    { col: -3, row: 2, imgIndex: 10 }, // pinheiro grande (índice 10)
    { col: -3, row: 4, imgIndex: 9 }, // arvore grande 2 (índice 9)
    { col: -2, row: 5, imgIndex: 8 }, // arvore grande 1 (índice 8)
    { col: 20, row: -2, imgIndex: 1 }, // arbusto (índice 1)
    { col: 22, row: 4, imgIndex: 8 }, // arvore grande (índice 8)
    { col: -10, row: 5, imgIndex: 9 } // arvore grande 2 (índice 9)
];

// Elementos da UI
const mainMenu = document.getElementById('main-menu');
const winScreen = document.getElementById('win-screen');
const hud = document.getElementById('hud');
const btnStart = document.getElementById('btn-start') || null;
const btnRestart = document.getElementById('btn-restart') || null;
const btnQuit = document.getElementById('btn-quit') || null;
const selectDifficulty = document.getElementById('difficulty') || null;
const timerDisplay = document.getElementById('timer-display') || null;
const diffDisplay = document.getElementById('diff-display') || null;

// Configurações por dificuldade
const CONFIG = {
    easy: { cols: 15, rows: 15, time: 300, name: 'FÁCIL' }, // 300s = 5 min
    medium: { cols: 25, rows: 25, time: 210, name: 'MÉDIO' }, // 210s = 3:30 min
    hard: { cols: 35, rows: 35, time: 120, name: 'DIFÍCIL' }   // 120s = 2 min
};

// Estado do Jogo
let state = {
    mode: 'menu', // menu, playing, win
    difficulty: 'easy',
    cols: 15,
    rows: 15,
    tileSize: 32,
    offsetX: 0,
    offsetY: 0,
    map: [],
    player: { x: 1, y: 1 },
    start: { x: 1, y: 1 },
    end: { x: 13, y: 13 },
    timeLeft: 0,
    lastTime: 0,
    decorations: []
};

// Teclas
const keys = {
    ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false,
    w: false, a: false, s: false, d: false
};

// Event Listeners UI
btnStart?.addEventListener('click', startGame);
btnRestart?.addEventListener('click', startGame);
btnQuit?.addEventListener('click', showMenu);

// Controle de input
window.addEventListener('keydown', (e) => {
    if (keys.hasOwnProperty(e.key) && state.mode === 'playing') {
        keys[e.key] = true;
        handleMovement();
    }
});

window.addEventListener('keyup', (e) => {
    if (keys.hasOwnProperty(e.key)) keys[e.key] = false;
});

function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    calculateTileSize();
}
window.addEventListener('resize', resizeCanvas);

function startGame() {
    state.difficulty = selectDifficulty?.value;
    const conf = CONFIG[state.difficulty];
    state.cols = conf.cols;
    state.rows = conf.rows;
    state.timeLeft = conf.time;
    state.lastTime = performance.now();
    
    diffDisplay.innerText = conf.name;
    
    mainMenu.classList.add('hidden');
    winScreen.classList.add('hidden');
    hud.classList.remove('hidden');
    
    resizeCanvas();
    generateMaze();
    resetPlayer();
    
    state.mode = 'playing';
    requestAnimationFrame(gameLoop);
}

function showMenu() {
    state.mode = 'menu';
    hud.classList.add('hidden');
    winScreen.classList.add('hidden');
    mainMenu.classList.remove('hidden');
}

function calculateTileSize() {
    // Espaço extra no topo para o HUD não cobrir o labirinto
    const hudHeight = 60; 
    
    // Calcula o tamanho ideal do tile para caber no canvas centralizado
    const maxTileW = canvas.width / state.cols;
    const maxTileH = (canvas.height - hudHeight) / state.rows;
    state.tileSize = Math.floor(Math.min(maxTileW, maxTileH));
    
    // Calcula offsets para centralizar (empurrando o labirinto para baixo do HUD)
    state.offsetX = Math.floor((canvas.width - (state.cols * state.tileSize)) / 2);
    state.offsetY = hudHeight + Math.floor((canvas.height - hudHeight - (state.rows * state.tileSize)) / 2);

    generateDecorations();
}

function generateDecorations() {
    state.decorations = [];

    // 1. Carrega todas as decorações manuais fixas
    for (const manual of manualDecorations) {
        if (manual.imgIndex >= 0 && manual.imgIndex < decorationsConfigs.length) {
            const config = decorationsConfigs[manual.imgIndex];
            state.decorations.push({
                col: manual.col,
                row: manual.row,
                img: config.img,
                sizeX: config.sizeX,
                sizeY: config.sizeY,
                offY: config.offY
            });
        }
    }
}

// Geração de Labirinto (Recursive Backtracker)
function generateMaze() {
    // 1 = Parede, 0 = Caminho
    state.map = Array(state.rows).fill(0).map(() => Array(state.cols).fill(1));
    
    // Algoritmo funciona melhor com dimensões ímpares e bordas sólidas
    const startX = 1;
    const startY = 1;
    state.map[startY][startX] = 0;
    
    let stack = [{x: startX, y: startY}];
    
    while (stack.length > 0) {
        let current = stack[stack.length - 1];
        let neighbors = getUnvisitedNeighbors(current.x, current.y);
        
        if (neighbors.length > 0) {
            let next = neighbors[Math.floor(Math.random() * neighbors.length)];
            // Quebra a parede entre o atual e o próximo
            state.map[current.y + (next.y - current.y) / 2][current.x + (next.x - current.x) / 2] = 0;
            // Marca o próximo como caminho
            state.map[next.y][next.x] = 0;
            stack.push(next);
        } else {
            stack.pop();
        }
    }

    // Define início e fim na borda conforme referência
    state.start = { x: 1, y: 0 }; // Topo esquerda
    state.end = { x: state.cols - 2, y: state.rows - 1 }; // Base direita
    
    // Abre a parede para o Início e Fim conectarem ao labirinto
    state.map[0][1] = 0; // Entrada start
    state.map[1][1] = 0; // Garante conexão do start com o labirinto
    
    state.map[state.rows - 1][state.cols - 2] = 0; // Saída end
    state.map[state.rows - 2][state.cols - 2] = 0; // Garante conexão do end com o labirinto
}

function getUnvisitedNeighbors(x, y) {
    let neighbors = [];
    const dirs = [
        { dx: 0, dy: -2 }, { dx: 2, dy: 0 },
        { dx: 0, dy: 2 }, { dx: -2, dy: 0 }
    ];
    
    for (let dir of dirs) {
        let nx = x + dir.dx;
        let ny = y + dir.dy;
        if (nx > 0 && nx < state.cols - 1 && ny > 0 && ny < state.rows - 1) {
            if (state.map[ny][nx] === 1) {
                neighbors.push({x: nx, y: ny});
            }
        }
    }
    return neighbors;
}

function resetPlayer() {
    state.player.x = state.start.x;
    state.player.y = state.start.y;
}

// Movimento contínuo ou por grid? Para labirinto clássico tile-based, movimento em grid é melhor
// usando um cooldown ou onKeyDown
function handleMovement() {
    let dx = 0;
    let dy = 0;
    
    if (keys.ArrowUp || keys.w) dy = -1;
    else if (keys.ArrowDown || keys.s) dy = 1;
    else if (keys.ArrowLeft || keys.a) dx = -1;
    else if (keys.ArrowRight || keys.d) dx = 1;
    
    // Tenta mover
    if (dx !== 0 || dy !== 0) {
        let nx = state.player.x + dx;
        let ny = state.player.y + dy;
        
        // Colisão com parede
        if (nx >= 0 && nx < state.cols && ny >= 0 && ny < state.rows) {
            if (state.map[ny][nx] === 0) {
                state.player.x = nx;
                state.player.y = ny;
            }
        }
        
        // Reset inputs to require new press for next move (grid-based feel)
        keys.ArrowUp = keys.ArrowDown = keys.ArrowLeft = keys.ArrowRight = false;
        keys.w = keys.a = keys.s = keys.d = false;
        
        checkWin();
    }
}

function checkWin() {
    if (state.player.x === state.end.x && state.player.y === state.end.y) {
        state.mode = 'win';
        hud.classList.add('hidden');
        winScreen.classList.remove('hidden');
    }
}

// Atualização de Lógica
function update(dt) {
    if (state.mode !== 'playing') return;
    
    // Atualiza o Timer de Mutação
    state.timeLeft -= dt;
    
    if (state.timeLeft <= 0) {
        // Tempo esgotou: Labirinto muda!
        generateMaze();
        resetPlayer(); // Jogador volta para o início conforme aprovado pelo usuário
        state.timeLeft = CONFIG[state.difficulty].time;
    }
    
    // Formata o tempo para MM:SS
    let m = Math.floor(state.timeLeft / 60);
    let s = Math.floor(state.timeLeft % 60);
    timerDisplay.innerText = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// Renderização (Estilo Pixel Art)
function draw() {
    const ts = state.tileSize;
    const ox = state.offsetX;
    const oy = state.offsetY;

    // Fundo inteiro de grama
    if (imgGrama.complete) {
        for (let bgY = 0; bgY < canvas.height; bgY += ts) {
            for (let bgX = 0; bgX < canvas.width; bgX += ts) {
                ctx.drawImage(imgGrama, bgX, bgY, ts, ts);
            }
        }
    } else {
        ctx.fillStyle = '#73a852';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    if (state.mode !== 'playing') return;
    
    // Desenha as decorações do fundo (alinhadas ao grid)
    for (const dec of state.decorations) {
        if (dec.img.complete) {
            // O offY sobe a imagem para que a base da árvore (tronco) fique na linha selecionada
            const drawX = ox + dec.col * ts;
            const drawY = oy + dec.row * ts - (dec.offY * ts);
            ctx.drawImage(dec.img, drawX, drawY, ts * dec.sizeX, ts * dec.sizeY);
        }
    }
    
    // Desenha o Labirinto
    for (let y = 0; y < state.rows; y++) {
        for (let x = 0; x < state.cols; x++) {
            if (state.map[y][x] === 1) {
                // Parede (muro.png)
                if (imgMuro.complete) {
                    ctx.drawImage(imgMuro, ox + x * ts, oy + y * ts, ts, ts);
                } else {
                    ctx.fillStyle = '#4a5462';
                    ctx.fillRect(ox + x * ts, oy + y * ts, ts, ts);
                }
            } else {
                // Caminho (grama.png)
                if (imgGrama.complete) {
                    ctx.drawImage(imgGrama, ox + x * ts, oy + y * ts, ts, ts);
                } else {
                    ctx.fillStyle = '#73a852';
                    ctx.fillRect(ox + x * ts, oy + y * ts, ts, ts);
                }
            }
        }
    }
    
    // Desenha Início (Sinal de START)
    if (imgStart.complete) {
        ctx.drawImage(imgStart, ox + state.start.x * ts, oy + state.start.y * ts, ts, ts);
    } else {
        ctx.fillStyle = '#8b5a2b'; // Placa de madeira
        ctx.fillRect(ox + state.start.x * ts, oy + state.start.y * ts, ts, ts);
        ctx.fillStyle = '#fff';
        ctx.font = `${ts/3}px "Press Start 2P"`;
        ctx.textAlign = "center";
        ctx.fillText("ST", ox + state.start.x * ts + ts/2, oy + state.start.y * ts + ts/2);
    }
    
    // Desenha Fim (Bandeira de FINISH)
    if (imgEnd.complete) {
        ctx.drawImage(imgEnd, ox + state.end.x * ts, oy + state.end.y * ts, ts, ts);
    } else {
        ctx.fillStyle = '#e74c3c'; // Bandeira vermelha
        ctx.fillRect(ox + state.end.x * ts, oy + state.end.y * ts, ts, ts);
        ctx.fillStyle = '#fff';
        ctx.fillText("FN", ox + state.end.x * ts + ts/2, oy + state.end.y * ts + ts/2);
    }
    
    // Desenha Jogador (Cubo Azul herói)
    ctx.fillStyle = '#3498db';
    // Adiciona um pequeno padding para o jogador ser menor que o tile
    const pad = ts * 0.2;
    ctx.fillRect(ox + state.player.x * ts + pad, oy + state.player.y * ts + pad, ts - pad*2, ts - pad*2);
    
    // Olhinhos no jogador
    ctx.fillStyle = '#fff';
    ctx.fillRect(ox + state.player.x * ts + pad*2, oy + state.player.y * ts + pad*1.5, ts*0.15, ts*0.15);
    ctx.fillRect(ox + state.player.x * ts + ts - pad*2 - ts*0.15, oy + state.player.y * ts + pad*1.5, ts*0.15, ts*0.15);
}

function gameLoop(timestamp) {
    const dt = (timestamp - state.lastTime) / 1000;
    state.lastTime = timestamp;
    
    update(dt);
    draw();
    
    if (state.mode === 'playing') {
        requestAnimationFrame(gameLoop);
    }
}

// Config inicial da tela
resizeCanvas();
