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

// Constantes do Jogo
const WORLD_SCALE = 4;
const BASE_GRID_COLS = 60;
const BASE_GRID_ROWS = 60;
const MINIMAP_REFERENCE_WIDTH = 1024;
const MINIMAP_REFERENCE_HEIGHT = 592;
const MAP_WIDTH = MINIMAP_REFERENCE_WIDTH * WORLD_SCALE;
const MAP_HEIGHT = MINIMAP_REFERENCE_HEIGHT * WORLD_SCALE;
const TILE_WIDTH = MAP_WIDTH / BASE_GRID_COLS;
const TILE_HEIGHT = MAP_HEIGHT / BASE_GRID_ROWS;
const TILE_SIZE = Math.min(TILE_WIDTH, TILE_HEIGHT);

/** Retângulo em pixels a partir da grade do mundo (tiles absolutos). */
function rectTiles(tx, ty, tw, th) {
    return {
        x: tx * TILE_WIDTH,
        y: ty * TILE_HEIGHT,
        width: tw * TILE_WIDTH,
        height: th * TILE_HEIGHT
    };
}

/** Posição/tamanho no minimapa 60×60 lógico → escalado para o mundo real. */
function layoutRect(tx, ty, tw, th) {
    return rectTiles(tx, ty, tw, th);
}

// Configuração da Viewport / Câmera
const VIEWPORT_WIDTH = 1024;
const VIEWPORT_HEIGHT = 592;
const MINIMAP_WIDTH = 280;
const MINIMAP_HEIGHT = Math.round((MINIMAP_WIDTH * MINIMAP_REFERENCE_HEIGHT) / MINIMAP_REFERENCE_WIDTH);
const MINIMAP_MARGIN = 12;

canvas.width = VIEWPORT_WIDTH;
canvas.height = VIEWPORT_HEIGHT;

// Estado de Entrada (Input)
const keys = {
    w: false, a: false, s: false, d: false,
    ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false
};

window.addEventListener('keydown', (e) => {
    if (keys.hasOwnProperty(e.key)) keys[e.key] = true;
});
window.addEventListener('keyup', (e) => {
    if (keys.hasOwnProperty(e.key)) keys[e.key] = false;
});

// Sistema de Carregamento de Imagens
const assets = {
    images: {},
    load: function(key, src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.images[key] = img;
                resolve(img);
            };
            img.onerror = reject;
            img.src = src;
        });
    }
};

// Spawn na BIOS / ENTRY (coordenadas no minimapa lógico 60×60)
const BIOS_SPAWN_MINIMAP = { tx: 1.5, ty: 6.0 };

// Entidade do Jogador (Feixe de Energia)
const player = {
    x: BIOS_SPAWN_MINIMAP.tx * TILE_WIDTH + TILE_WIDTH / 2 - 8,
    y: BIOS_SPAWN_MINIMAP.ty * TILE_HEIGHT + TILE_HEIGHT / 2 - 8,
    width: 24,
    height: 24,
    speed: 180 * WORLD_SCALE,
    color: '#00ffff' // Azul ciano de energia
};

// Entidade da Câmera
const camera = {
    x: 0,
    y: 0,
    width: VIEWPORT_WIDTH,
    height: VIEWPORT_HEIGHT,
    follow: function(target) {
        // Centraliza a câmera no alvo
        this.x = target.x - this.width / 2;
        this.y = target.y - this.height / 2;
        
        // Mantém a câmera dentro dos limites do mapa
        this.x = Math.max(0, Math.min(this.x, MAP_WIDTH - this.width));
        this.y = Math.max(0, Math.min(this.y, MAP_HEIGHT - this.height));
    }
};

/** @typedef {{x:number,y:number,width:number,height:number,color:string,imageKey?:string,type?:'solid'|'maze'|'decor'|'placeholder'}} Obstacle */
/** @typedef {{id:string,title:string,tx:number,ty:number,tw:number,th:number,maze:string[],entry:[number,number],exit:[number,number]}} Station */

const stationOrder = [
    'ioBackplane',
    'biosCore',
    'instructionQueue',
    'cpuUnit',
    'osKernel',
    'systemResources',
    'chipset',
    'gpuUnit',
    'uiFinal'
];

/** @type {Station[]} */
const stations = [
    {
        id: 'ioBackplane', title: 'I/O BACKPLANE',
        tx: 6, ty: 3, tw: 13, th: 5,
        maze: [
            '#############',
            '###...###...#',
            '###.#.###.#.#',
            '....#.....#..',
            '#############'
        ],
        entry: [0, 3], exit: [12, 3]
    },
    {
        id: 'biosCore', title: 'BIOS / POWER ON',
        tx: 6, ty: 8, tw: 12, th: 11,
        maze: [
            '######.#####',
            '#..........#',
            '#.####.###.#',
            '#.#..#...#.#',
            '#.#.####.#.#',
            '#.#......#.#',
            '#.####.###.#',
            '#.#..#.#...#',
            '#.#.##.#....',
            '#..........#',
            '############'
        ],
        entry: [6, 0], exit: [11, 8]
    },
    {
        id: 'instructionQueue', title: 'INSTRUCTION QUEUE MAZE',
        tx: 22, ty: 8, tw: 8, th: 7,
        maze: [
            '########',
            '#...#..#',
            '#.#.##.#',
            '..#.....',
            '#.####.#',
            '#......#',
            '########'
        ],
        entry: [0, 3], exit: [7, 3]
    },
    {
        id: 'cpuUnit', title: 'CPU UNIT',
        tx: 29, ty: 4, tw: 8, th: 9,
        maze: [
            '########',
            '#......#',
            '#.####.#',
            '#.#..#.#',
            '....##.#',
            '#.#....#',
            '#.####.#',
            '#...#..#',
            '####.###'
        ],
        entry: [0, 4], exit: [4, 8]
    },
    {
        id: 'osKernel', title: 'OS KERNEL',
        tx: 29, ty: 18, tw: 14, th: 14,
        maze: [
            '####.#########',
            '#............#',
            '#.##########.#',
            '#.#........#.#',
            '#.#.######.#.#',
            '#.#.#....#.#.#',
            '#.#.#.##.#.#.#',
            '#.#.#..#.#.#..',
            '#.#.####.#.#.#',
            '#.#......#.#.#',
            '#.########.#.#',
            '#..........#.#',
            '############.#',
            '##############'
        ],
        entry: [4, 0], exit: [13, 7]
    },
    {
        id: 'systemResources', title: 'SYSTEM RESOURCES',
        tx: 51, ty: 4, tw: 8, th: 12,
        maze: [
            '########',
            '#......#',
            '#.####.#',
            '#.#..#.#',
            '....##.#',
            '#.#....#',
            '#.####.#',
            '#.#..#.#',
            '#.#.##.#',
            '#.#....#',
            '#.####.#',
            '####.###'
        ],
        entry: [0, 4], exit: [4, 11]
    },
    {
        id: 'chipset', title: 'CHIPSET',
        tx: 51, ty: 22, tw: 8, th: 12,
        maze: [
            '####.###',
            '#......#',
            '#.####.#',
            '#.#..#.#',
            '#.#.##.#',
            '#.#....#',
            '#.####.#',
            '#.#..#.#',
            '#.#.##.#',
            '#.#....#',
            '#.####.#',
            '####.###'
        ],
        entry: [4, 0], exit: [4, 11]
    },
    {
        id: 'gpuUnit', title: 'GPU',
        tx: 51, ty: 35, tw: 8, th: 12,
        maze: [
            '####.###',
            '#......#',
            '#.####.#',
            '#.#..#.#',
            '#.#.##.#',
            '#.#....#',
            '#.####.#',
            '#.#..#.#',
            '....##.#',
            '#.#....#',
            '#.####.#',
            '########'
        ],
        entry: [4, 0], exit: [0, 8]
    },
    {
        id: 'uiFinal', title: 'USER INTERFACE',
        tx: 29, ty: 38, tw: 15, th: 13,
        maze: [
            '###############',
            '#.............#',
            '#.###########.#',
            '#.#.........#.#',
            '#.#.#######.#.#',
            '#.#.#.....#.#..',
            '#.#.#.###.#.#.#',
            '#.#.#...#.#.#.#',
            '#.#.###.#.#.#.#',
            '#.#.....#.#.#.#',
            '#.#######.#.#.#',
            '#.........#.#.#',
            '#######.#######'
        ],
        entry: [14, 5], exit: [7, 12]
    }
];

const tracePathds = [
    [[1, 6], [6, 6]],
    [[18, 6], [18, 7], [12, 7], [12, 8]],
    [[17, 16], [20, 16], [20, 11], [22, 11]],
    [[29, 11], [27, 11], [27, 8], [29, 8]],
    [[33, 12], [33, 18]],
    [[42, 25], [46, 25], [46, 8], [51, 8]],
    [[55, 15], [55, 22]],
    [[55, 33], [55, 35]],
    [[51, 43], [43, 43]],
    [[36, 50], [36, 53], [57, 53], [57, 38]]
];

const mapLabels = [
    { text: 'SYSTEM MINIMAP:', tx: 1, ty: 1, size: 22, color: '#d5f7ea' },
    { text: 'START', tx: 1, ty: 3.7, size: 16, color: '#d7eee1' },
    { text: 'POINT', tx: 1, ty: 4.9, size: 16, color: '#d7eee1' },
    { text: 'I/O Backplane', tx: 9, ty: 2.2, size: 15, color: '#d7eee1' },
    { text: 'BATTERY', tx: 6.4, ty: 14.2, size: 14, color: '#d7eee1' },
    { text: 'BIOS /', tx: 10.2, ty: 14.2, size: 15, color: '#d7eee1' },
    { text: 'POWER ON', tx: 9.5, ty: 15.3, size: 15, color: '#d7eee1' },
    { text: 'LED', tx: 16.0, ty: 14.4, size: 14, color: '#d7eee1' },
    { text: 'EXIT POINT', tx: 57, ty: 38, size: 16, color: '#d7eee1' },
    { text: 'RAM BANKS 0-3', tx: 40.5, ty: 3.5, size: 16, color: '#d7eee1' },
    { text: 'PIPELINE LOGIC', tx: 35, ty: 10, size: 15, color: '#d7eee1' },
    { text: 'FINAL STAGE:', tx: 31.8, ty: 35.5, size: 17, color: '#d7eee1' }
];

/** @type {Obstacle[]} */
const componentObstacles = [
    // First sector details (reference-faithful)
    { ...layoutRect(4.8, 4.1, 0.9, 0.9), color: '#85939f', type: 'placeholder' }, // robot sprite placeholder
    { ...layoutRect(2.8, 7.1, 2.0, 2.9), color: '#9b9a87', type: 'placeholder' }, // mail/drive module
    { ...layoutRect(2.8, 10.7, 2.0, 2.8), color: '#7e8289', type: 'placeholder' }, // floppy module
    { ...layoutRect(5.8, 9.4, 2.6, 4.7), color: '#3a4148', type: 'placeholder' }, // battery module
    { ...layoutRect(9.0, 9.4, 3.7, 4.7), color: '#303741', type: 'placeholder' }, // BIOS module
    { ...layoutRect(13.0, 9.4, 4.1, 4.7), color: '#3b3d42', type: 'placeholder' }, // LED board module
    { ...layoutRect(8.2, 5.3, 1.1, 0.7), color: '#909e7d', type: 'placeholder' }, // capacitor top
    { ...layoutRect(11.2, 5.3, 1.1, 0.7), color: '#9e7d7d', type: 'placeholder' }, // capacitor top
    { ...layoutRect(14.2, 5.3, 1.1, 0.7), color: '#8b7d9e', type: 'placeholder' }, // capacitor top
    { ...layoutRect(2, 4, 3, 8), color: '#2f3c46', type: 'decor' },
    { ...layoutRect(40, 5, 2, 2), color: '#2c3144', type: 'placeholder' },
    { ...layoutRect(38, 8, 3, 3), color: '#2c3144', type: 'placeholder' },
    { ...layoutRect(40, 11, 2, 3), color: '#2c3144', type: 'placeholder' },
    { ...layoutRect(40, 4, 8, 6), color: '#1d2331', imageKey: 'ramSlot', type: 'decor' },
    { ...layoutRect(22, 12, 6, 22), color: '#153040', type: 'decor' },
    { ...layoutRect(10, 27, 13, 7), color: '#2f3135', type: 'placeholder' },
    { ...layoutRect(6, 36, 13, 12), color: '#2f3135', type: 'placeholder' },
    { ...layoutRect(44, 18, 7, 3), color: '#2e3e50', type: 'decor' },
    { ...layoutRect(44, 24, 7, 3), color: '#2e3e50', type: 'decor' },
    { ...layoutRect(44, 30, 7, 3), color: '#2e3e50', type: 'decor' },
    { ...layoutRect(45, 35, 4, 2), color: '#425e7f', type: 'decor' },
    { ...layoutRect(45, 39, 4, 2), color: '#425e7f', type: 'decor' },
    { ...layoutRect(24, 43, 3, 3), color: '#3a3f48', type: 'placeholder' }
];

/** @type {Obstacle[]} */
const firstSectorCollision = [
    // bloco escuro à esquerda do início
    { ...layoutRect(0, 5, 4.8, 14), color: '#26323b', type: 'solid' },
    // paredes do corredor de entrada para o BIOS
    { ...layoutRect(5.8, 8, 0.3, 11), color: '#31404d', type: 'solid' },
    { ...layoutRect(18.0, 8, 0.3, 11), color: '#31404d', type: 'solid' },
    { ...layoutRect(5.8, 18.7, 12.5, 0.3), color: '#31404d', type: 'solid' }
];

const missingComponentPlaceholders = [
    'Conectores traseiros detalhados',
    'Conjunto completo de capacitores discretos',
    'Conjunto completo de resistores de trilha',
    'Soquete circular da bateria CMOS',
    'Pacote de chips auxiliares de I/O'
];

function stationRect(station) {
    return layoutRect(station.tx, station.ty, station.tw, station.th);
}

function stationCellRect(station, cx, cy) {
    const base = stationRect(station);
    const cellW = base.width / station.tw;
    const cellH = base.height / station.th;
    return {
        x: base.x + cx * cellW,
        y: base.y + cy * cellH,
        width: cellW,
        height: cellH
    };
}

/** @returns {Obstacle[]} */
function buildStationMazeWalls() {
    const walls = [];
    for (const station of stations) {
        for (let y = 0; y < station.maze.length; y++) {
            const row = station.maze[y];
            for (let x = 0; x < row.length; x++) {
                if (row[x] !== '#') continue;
                const r = stationCellRect(station, x, y);
                walls.push({
                    ...r,
                    color: '#2c3743',
                    type: /** @type {'maze'} */ ('maze')
                });
            }
        }
    }
    return walls;
}

/** @type {Obstacle[]} */
const stationMazeWalls = buildStationMazeWalls();
/** @type {Obstacle[]} */
const obstacles = [...stationMazeWalls, ...firstSectorCollision];
const collisionSolids = [...stationMazeWalls, ...firstSectorCollision];

const stationGoals = stations.map((station) => ({
    id: station.id,
    title: station.title,
    rect: stationCellRect(station, station.exit[0], station.exit[1])
}));

const stationProgress = {
    order: stationOrder,
    index: 0
};

function tileToWorld(v) {
    return v * TILE_WIDTH;
}

function tileToWorldY(v) {
    return v * TILE_HEIGHT;
}

function drawFrameAndBoard() {
    ctx.fillStyle = '#08171f';
    ctx.fillRect(0, 0, MAP_WIDTH, MAP_HEIGHT);

    ctx.fillStyle = '#0a151d';
    ctx.fillRect(
        tileToWorld(0.8),
        tileToWorldY(0.8),
        tileToWorld(58.4),
        tileToWorldY(58.4)
    );

    ctx.strokeStyle = '#49b889';
    ctx.lineWidth = 5;
    ctx.strokeRect(
        tileToWorld(0.8),
        tileToWorldY(0.8),
        tileToWorld(58.4),
        tileToWorldY(58.4)
    );
}

function drawCircuitBackground() {
    const spacingX = TILE_WIDTH;
    const spacingY = TILE_HEIGHT;
    ctx.strokeStyle = '#133b43';
    ctx.lineWidth = 2;
    for (let x = spacingX; x < MAP_WIDTH; x += spacingX) {
        ctx.beginPath();
        ctx.moveTo(x, tileToWorldY(3));
        ctx.lineTo(x, MAP_HEIGHT - tileToWorldY(1));
        ctx.stroke();
    }
    for (let y = tileToWorldY(3); y < MAP_HEIGHT; y += spacingY) {
        ctx.beginPath();
        ctx.moveTo(tileToWorld(1), y);
        ctx.lineTo(MAP_WIDTH - tileToWorld(1), y);
        ctx.stroke();
    }
}

function drawTracePaths() {
    for (const path of tracePathds) {
        ctx.beginPath();
        path.forEach(([tx, ty], i) => {
            const x = tileToWorld(tx);
            const y = tileToWorldY(ty);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#1c4f41';
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.lineWidth = 4;
        ctx.strokeStyle = '#4ece9f';
        ctx.stroke();
    }
}

function drawStations() {
    for (const station of stations) {
        const r = stationRect(station);
        ctx.fillStyle = '#a9967a';
        ctx.fillRect(r.x, r.y, r.width, r.height);
        ctx.fillStyle = '#2a2e35';
        ctx.fillRect(r.x + 6, r.y + 6, r.width - 12, r.height - 12);
        ctx.strokeStyle = '#d6c3a1';
        ctx.lineWidth = 3;
        ctx.strokeRect(r.x, r.y, r.width, r.height);
        ctx.fillStyle = '#d8e7e0';
        ctx.font = `${Math.max(10, Math.floor(TILE_SIZE * 0.34))}px monospace`;
        ctx.fillText(station.title, r.x + 4, r.y - Math.max(12, TILE_SIZE * 0.7));
    }
}

function drawDecorComponents() {
    for (const obs of componentObstacles) {
        if (obs.imageKey && assets.images[obs.imageKey]) {
            ctx.drawImage(assets.images[obs.imageKey], obs.x, obs.y, obs.width, obs.height);
            continue;
        }
        ctx.fillStyle = obs.color || '#394452';
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        ctx.strokeStyle = obs.type === 'placeholder' ? '#f2c68f' : '#6fb9a0';
        ctx.lineWidth = 2;
        ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);

        if (obs.type === 'placeholder') {
            ctx.fillStyle = '#f5d8ad';
            ctx.font = `${Math.max(9, Math.floor(TILE_SIZE * 0.32))}px monospace`;
            ctx.fillText('PH', obs.x + 3, obs.y + 3);
        }
    }
}

// Lógica para desenhar os labels no minimapa
function drawMapLabels() {
    ctx.textBaseline = 'top';
    for (const label of mapLabels) {
        ctx.fillStyle = '#000000';
        ctx.font = `${Math.max(9, Math.floor(label.size))}px monospace`;
        const x = tileToWorld(label.tx);
        const y = tileToWorldY(label.ty);
        ctx.fillText(label.text, x + 2, y + 2);
        ctx.fillStyle = label.color;
        ctx.fillText(label.text, x, y);
    }
}

// Lógica para desenhar os obstáculos no minimapa
function drawObstacles() {
    for (const obs of obstacles) {
        ctx.fillStyle = obs.color || '#444';
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        ctx.strokeStyle = obs.type === 'maze' ? '#59d7a4' : '#555';
        ctx.lineWidth = 2;
        ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);
    }
}

function drawStationGoals() {
    for (let i = 0; i < stationGoals.length; i++) {
        const goal = stationGoals[i];
        const isDone = i < stationProgress.index;
        const isCurrent = i === stationProgress.index;
        ctx.fillStyle = isDone ? '#3aa26f' : (isCurrent ? '#d6c26d' : '#636d79');
        ctx.fillRect(goal.rect.x, goal.rect.y, goal.rect.width, goal.rect.height);
        ctx.strokeStyle = '#d6e6f0';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(goal.rect.x, goal.rect.y, goal.rect.width, goal.rect.height);
    }
}

// Lógica para desenhar o jogador no minimapa
function drawPlayerEntity() {
    ctx.fillStyle = player.color;
    ctx.beginPath();
    ctx.arc(player.x + player.width / 2, player.y + player.height / 2, player.width / 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 15;
    ctx.shadowColor = player.color;
    ctx.beginPath();
    ctx.arc(player.x + player.width / 2, player.y + player.height / 2, player.width / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
}


// Lógica para desenhar o mundo completo no minimapa
function drawFullWorld() {
    drawFrameAndBoard();
    drawCircuitBackground();
    drawTracePaths();
    drawStations();
    drawDecorComponents();
    drawObstacles();
    drawStationGoals();
    drawMapLabels();
    drawPlayerEntity();
}

// Lógica para desenhar o minimapa
function drawMinimap() {
    const x = VIEWPORT_WIDTH - MINIMAP_WIDTH - MINIMAP_MARGIN;
    const y = MINIMAP_MARGIN;
    const scaleX = MINIMAP_WIDTH / MAP_WIDTH;
    const scaleY = MINIMAP_HEIGHT / MAP_HEIGHT;

    ctx.save();
    ctx.fillStyle = 'rgba(2, 10, 16, 0.92)';
    ctx.fillRect(x - 5, y - 5, MINIMAP_WIDTH + 10, MINIMAP_HEIGHT + 10);
    ctx.strokeStyle = '#5ee0b0';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 5, y - 5, MINIMAP_WIDTH + 10, MINIMAP_HEIGHT + 10);

    ctx.beginPath();
    ctx.rect(x, y, MINIMAP_WIDTH, MINIMAP_HEIGHT);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(scaleX, scaleY);
    drawFullWorld();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(
        x + camera.x * scaleX,
        y + camera.y * scaleY,
        camera.width * scaleX,
        camera.height * scaleY
    );

    const miniPlayerX = x + (player.x + player.width / 2) * scaleX;
    const miniPlayerY = y + (player.y + player.height / 2) * scaleY;
    ctx.fillStyle = '#7efcff';
    ctx.beginPath();
    ctx.arc(miniPlayerX, miniPlayerY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

// Detecção de Colisão AABB
function checkCollision(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
    );
}

// Lógica para atualizar o mundo
let lastTime = 0;
function update(dt = 0.5) {
    // Lógica de movimentação
    let dx = 0;
    let dy = 0;

    if (keys.w || keys.ArrowUp) dy -= 1;
    if (keys.s || keys.ArrowDown) dy += 1;
    if (keys.a || keys.ArrowLeft) dx -= 1;
    if (keys.d || keys.ArrowRight) dx += 1;

    // Normaliza movimentação diagonal para não andar mais rápido
    if (dx !== 0 && dy !== 0) {
        const length = Math.sqrt(dx * dx + dy * dy);
        dx /= length;
        dy /= length;
    }

    const nextX = player.x + dx * player.speed * dt;
    const nextY = player.y + dy * player.speed * dt;

    // Limites do mapa
    let boundedX = Math.max(0, Math.min(nextX, MAP_WIDTH - player.width));
    let boundedY = Math.max(0, Math.min(nextY, MAP_HEIGHT - player.height));

    // Hitbox para a próxima posição (separado por eixo para deslizar na parede)
    const nextRectX = { x: boundedX, y: player.y, width: player.width, height: player.height };
    const nextRectY = { x: player.x, y: boundedY, width: player.width, height: player.height };

    // Checagem de Colisão
    let collisionX = false;
    let collisionY = false;

    for (const obs of collisionSolids) {
        if (checkCollision(nextRectX, obs)) collisionX = true;
        if (checkCollision(nextRectY, obs)) collisionY = true;
    }

    if (!collisionX) player.x = boundedX;
    if (!collisionY) player.y = boundedY;

    if (stationProgress.index < stationGoals.length) {
        const currentGoal = stationGoals[stationProgress.index].rect;
        if (checkCollision(player, currentGoal)) {
            stationProgress.index += 1;
        }
    }

    // Atualiza a Câmera
    camera.follow(player);
}

// Loop de Renderização
function render() {
    // Limpa o Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Salva o contexto para aplicar a translação da câmera
    ctx.save();
    
    // Aplica a translação da câmera
    ctx.translate(-camera.x, -camera.y);

    // --- DESENHA O MUNDO ---
    drawFullWorld();

    // Restaura o contexto
    ctx.restore();

    // --- DESENHA A CAMADA DE UI (Fixa na tela) ---
    ctx.fillStyle = '#fff';
    ctx.font = '16px monospace';
    ctx.shadowBlur = 2;
    ctx.shadowColor = '#000';
    ctx.fillText(`Pos: (${Math.round(player.x)}, ${Math.round(player.y)})`, 10, 20);
    ctx.fillText(`Cam: (${Math.round(camera.x)}, ${Math.round(camera.y)})`, 10, 40);
    ctx.fillText(`Labirintos: ${Math.min(stationProgress.index, stationGoals.length)}/${stationGoals.length}`, 10, 60);
    if (stationProgress.index < stationGoals.length) {
        ctx.fillText(`Objetivo: ${stationGoals[stationProgress.index].title}`, 10, 80);
    } else {
        ctx.fillText('Todos os mini-labirintos concluidos. Siga para o EXIT POINT.', 10, 80);
    }
    ctx.fillText('WASD ou Setas para mover', 10, VIEWPORT_HEIGHT - 10);
    ctx.shadowBlur = 0;

    drawMinimap();
}

// Game Loop Principal
function gameLoop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = (timestamp - lastTime) / 1000; // Delta time em segundos
    lastTime = timestamp;

    update(dt);
    render();

    requestAnimationFrame(gameLoop);
}

// Inicialização do Jogo e Carregamento de Recursos
async function initGame() {
    console.log('Loading assets...');
    console.warn('Placeholders ativos para componentes faltantes:', missingComponentPlaceholders);
    const root = '';
    const REMOVE = 'assets/remove/';
    /** Carrega sem abortar o jogo inteiro (fallback = retângulo colorido). */
    async function loadOptional(key, src) {
        try {
            await assets.load(key, src);
        } catch (e) {
            console.warn(`Optional asset skipped: ${key} (${src})`, e);
        }
    }

    try {
        await Promise.all([
            assets.load('cpuSocket', `${root}image.png`),
            assets.load('ramSlot', 'assets/ram_slot.png'),
            assets.load('pilha_low', 'assets/pilha_low.png')
        ]);
        await Promise.all([
            loadOptional('chip16', `${REMOVE}Circuito_Integrado_-_16_pinos-removebg-preview.png`),
            loadOptional('dataChip', `${REMOVE}Circuito_Integrado_--removebg-preview.png`),
            loadOptional('gpuChip', `${REMOVE}image_71-removebg-preview.png`),
            loadOptional('osChip', `${REMOVE}image_74-removebg-preview.png`),
            loadOptional('storageChip', `${REMOVE}image_68-removebg-preview.png`),
            loadOptional('ioChip', `${REMOVE}image_73-removebg-preview.png`),
            loadOptional('netChip', 'assets/Resistor.png'),
            loadOptional('audioChip', 'assets/Resistor2.png'),
            loadOptional('capSmd', `${REMOVE}Capacitor_Eletrolítico_SMD-removebg-preview.png`)
        ]);
        console.log('Assets loaded. Starting game loop...');
        requestAnimationFrame(gameLoop);
    } catch (error) {
        console.error('Failed to load required assets:', error);
    }
}

// Inicia o processo de load
initGame();
