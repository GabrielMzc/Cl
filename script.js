'use strict';
/* ═══════════════════════════════════════════
   ROMANTIC MEMORY v2 — Enriched Script
   ═══════════════════════════════════════════ */

// ── Image data ────────────────────────────
const IMG_DIR = 'img/';
const IMAGE_FILES = [
    'WhatsApp Image 2026-03-02 at 22.23.35.jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.36(1).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.36.jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.37(1).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.37(2).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.37(3).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.37(4).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.37(5).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.37.jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.38(1).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.38(2).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.38(3).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.38(4).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.38(5).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.38.jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.39(1).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.39(2).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.39(3).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.39(4).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.39(5).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.39(6).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.39.jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.40(1).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.40(2).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.40(3).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.40(4).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.40(5).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.40(6).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.40.jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.41(1).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.41(2).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.41(3).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.41(4).jpeg',
    'WhatsApp Image 2026-03-02 at 22.23.41.jpeg',
];

const CAPTIONS = [
    'Esse sorriso me prendeu desde o primeiro dia 💕',
    'Você transforma qualquer lugar em lar 🌹',
    'Cada momento ao seu lado é único',
    'Olhando pra você: que sorte a minha 🥹',
    'Você é meu lugar favorito no mundo',
    'Com você o tempo para e o coração acelera',
    'Tudo que eu nunca soube que precisava 🌸',
    'Minha pessoa favorita, meu amor favorito ✨',
    'Impossível não sorrir quando você está perto',
    'Você faz tudo mais bonito, inclusive minha vida 💞',
    'Cada foto sua é um poema',
    'A resposta pra perguntas que eu nem sabia que tinha 🌷',
    'Te amo todos os dias que me restarem 💍',
    'Meu conto de fadas preferido 📖',
    'Com você, dias nublados parecem ensolarados ☀️',
    'Meu coração te escolheu antes de eu perceber',
    'Você tem o jeito mais lindo de existir 🌹',
    'Nosso amor é minha obra favorita 🎨',
    'Você me faz querer ser o melhor de mim 💪',
    'Te amo não só quando está fácil',
    'Cada detalhe seu é perfeito pra mim 🥰',
    'Porto seguro e maior aventura ao mesmo tempo',
    'A vida fez mais sentido quando te encontrei ✨',
    'Você tem a risada mais bonita do mundo 😍',
    'Te olhar é minha atividade favorita',
    'Meu hoje e todo o meu amanhã 💕',
    'Obrigado por existir e por ter entrado na minha vida',
    'Linda, incrível e minha 🌸',
    'Nosso amor tem gosto do que quero pra sempre',
    'Prova de que a vida fica mais bonita com você',
    'A parte que faltava em todas minhas histórias',
    'Com você aprendi que amor de verdade faz crescer',
    'Te escolheria todas as vezes, em todas as vidas ♾️',
    'Para sempre e mais um pouquinho... 💍💕',
];

const TICKER_WISHES = [
    'Te amo mais do que consigo expressar',
    'Você é a melhor parte de cada dia',
    'Com você, tudo faz sentido',
    'Eternamente grato por te ter ao meu lado',
    'Meu sorriso tem o seu nome',
    'Você é meu lar onde quer que eu esteja',
    'Cada dia ao seu lado é um presente',
    'Você deixa minha vida mais bonita',
    'Te escolheria mais uma vez, sempre',
    'Você é minha paz e minha alegria',
    'Com você aprendi o verdadeiro significado de amor',
    'Você me completa de um jeito que palavras não descrevem',
];

const SIZE_PATTERN = ['sqr', 'tall', 'sqr', 'wide', 'sqr', 'sqr', 'tall', 'wide'];

// Grid layout pattern: span2 makes it take 2 cols, span2r makes 2 rows
const GRID_SPANS = [
    'span2', '', '', 'span2r', '', 'span2', '', '', '', 'span2', 'span2r', '',
    '', 'span2', '', '', '', 'span2', 'span2r', '', '',
];

const PROPOSAL_LINES = [
    'Você já imaginou estar\nno lugar mais estrelado do mundo?',
    'Sob o céu mais limpo da Terra...\nno deserto do Atacama, no Chile...',
    'Com milhares de estrelas\nnos testemunhando...',
    'Eu quero te fazer\na pergunta mais importante da minha vida.',
    '💕 Você quer casar comigo? 💍',
];

// ── Helpers ────────────────────────────────
const $ = id => document.getElementById(id);
const enc = s => encodeURIComponent(s);
const rand = (a, b) => Math.random() * (b - a) + a;
const randi = (a, b) => Math.floor(rand(a, b + 1));

// ═══════════════════════════════════════════
// BACKGROUND STAR CANVAS
// ═══════════════════════════════════════════
let mainStars = [];
let mousePX = 0.5, mousePY = 0.5;

function initStarCanvas() {
    const canvas = $('starCanvas');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        buildStars();
    }

    function buildStars() {
        const count = Math.floor((canvas.width * canvas.height) / 3500);
        mainStars = Array.from({ length: count }, () => ({
            x: rand(0, canvas.width),
            y: rand(0, canvas.height),
            r: rand(0.2, 1.6),
            alpha: rand(0.2, 0.9),
            speed: rand(0.0003, 0.002),
            phase: rand(0, Math.PI * 2),
            px: rand(-1, 1), // parallax weight
            py: rand(-1, 1),
        }));
    }

    function draw(t) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        mainStars.forEach(s => {
            const px = s.x + s.px * (mousePX - 0.5) * 18;
            const py = s.y + s.py * (mousePY - 0.5) * 18;
            const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
            ctx.beginPath();
            ctx.arc(px, py, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(232,220,200,${a})`;
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }

    document.addEventListener('mousemove', e => {
        mousePX = e.clientX / window.innerWidth;
        mousePY = e.clientY / window.innerHeight;
    });

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
}

// ═══════════════════════════════════════════
// FALLING PETALS
// ═══════════════════════════════════════════
function initPetals() {
    const container = $('petalsContainer');
    const emojis = ['🌸', '🌹', '🌷', '✨', '💕', '💫', '🌺', '⭐'];
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'petal';
        p.textContent = emojis[i % emojis.length];
        p.style.cssText = `
      left: ${rand(0, 100)}%;
      animation-duration: ${rand(10, 22)}s;
      animation-delay: -${rand(0, 22)}s;
      font-size: ${rand(0.6, 1.3)}rem;
    `;
        container.appendChild(p);
    }
}

// ═══════════════════════════════════════════
// OPENING SPARKLES
// ═══════════════════════════════════════════
function initOpeningSparkles() {
    const container = $('openingSparkles');
    const glyphs = ['✦', '✧', '⋆', '★', '◇', '✶'];
    for (let i = 0; i < 28; i++) {
        const s = document.createElement('span');
        s.className = 'op-spark';
        s.textContent = glyphs[i % glyphs.length];
        s.style.cssText = `
      left: ${rand(5, 95)}%;
      top: ${rand(5, 95)}%;
      font-size: ${rand(0.5, 1.1)}rem;
      animation-duration: ${rand(3, 6)}s;
      animation-delay: -${rand(0, 6)}s;
    `;
        container.appendChild(s);
    }
}

// ═══════════════════════════════════════════
// OPENING SCREEN
// ═══════════════════════════════════════════
function initOpening() {
    $('openBtn').addEventListener('click', () => {
        $('opening').classList.add('dissolve');
        setTimeout(() => {
            $('opening').classList.add('hidden');
            $('mainContent').classList.remove('hidden');
            animateStats();
        }, 1200);
    });
}

// ═══════════════════════════════════════════
// STATS COUNTER ANIMATION
// ═══════════════════════════════════════════
function animateStats() {
    // Day counter: since a date or just show 365 animated
    const el0 = $('stat0');
    if (el0) {
        let n = 0;
        const target = 365;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
            n = Math.min(n + step, target);
            el0.textContent = n;
            if (n >= target) clearInterval(timer);
        }, 25);
    }
    const el2 = $('stat2');
    if (el2) {
        setTimeout(() => {
            let n = 0;
            const timer = setInterval(() => {
                n++;
                el2.textContent = n;
                if (n >= 1) clearInterval(timer);
            }, 60);
        }, 800);
    }
}

// ═══════════════════════════════════════════
// SPARKLE BURST on polaroid click
// ═══════════════════════════════════════════
function sparkBurst(x, y) {
    const overlay = $('sparkleOverlay');
    const glyphs = ['✦', '✨', '💕', '⭐', '✶', '💖', '🌸'];
    for (let i = 0; i < 14; i++) {
        const el = document.createElement('span');
        el.className = 'burst-star';
        const angle = (i / 14) * Math.PI * 2;
        const dist = rand(40, 100);
        const bx = Math.cos(angle) * dist;
        const by = Math.sin(angle) * dist - rand(20, 60);
        el.textContent = glyphs[i % glyphs.length];
        el.style.cssText = `
      left: ${x}px; top: ${y}px;
      --bx: ${bx}px; --by: ${by}px;
      --br: ${rand(-180, 180)}deg;
      font-size: ${rand(0.8, 1.5)}rem;
      animation-duration: ${rand(0.5, 0.9)}s;
    `;
        overlay.appendChild(el);
        setTimeout(() => el.remove(), 1000);
    }
}

// ═══════════════════════════════════════════
// POLAROID WALL
// ═══════════════════════════════════════════
function buildPolaroidWall() {
    const wall = $('polaroidWall');
    if (!wall) return;

    IMAGE_FILES.forEach((file, i) => {
        const size = SIZE_PATTERN[i % SIZE_PATTERN.length];
        const caption = CAPTIONS[i % CAPTIONS.length];
        const p = document.createElement('div');
        p.className = `polaroid ${size}`;
        p.dataset.index = i;
        p.innerHTML = `
      <img class="polaroid-img" src="${IMG_DIR}${enc(file)}"
           alt="Memória ${i + 1}" loading="${i < 6 ? 'eager' : 'lazy'}" />
      <div class="polaroid-caption">
        <span class="polaroid-caption-text">${caption}</span>
      </div>
    `;
        p.addEventListener('click', (e) => {
            const rect = p.getBoundingClientRect();
            sparkBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
            setTimeout(() => openLightbox(i), 120);
        });
        p.style.opacity = '0';
        wall.appendChild(p);
    });

    // Staggered fade-in via IntersectionObserver
    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
                entry.target.style.opacity = '1';
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    wall.querySelectorAll('.polaroid').forEach(p => obs.observe(p));
}

// ═══════════════════════════════════════════
// PHOTO GRID (2nd section, different layout)
// ═══════════════════════════════════════════
function buildPhotoGrid() {
    const grid = $('photoGrid');
    if (!grid) return;

    // Use last 21 images (skip first 13 already in polaroid)
    const startIdx = 13;
    const subset = IMAGE_FILES.slice(startIdx, startIdx + 21);

    subset.forEach((file, i) => {
        const realIndex = startIdx + i;
        const span = GRID_SPANS[i % GRID_SPANS.length];
        const item = document.createElement('div');
        item.className = `pg-item ${span}`;
        item.innerHTML = `<img src="${IMG_DIR}${enc(file)}" alt="Memória ${realIndex + 1}" loading="lazy" />`;
        item.addEventListener('click', (e) => {
            sparkBurst(e.clientX, e.clientY);
            setTimeout(() => openLightbox(realIndex), 120);
        });
        grid.appendChild(item);
    });
}

// ═══════════════════════════════════════════
// FILM STRIP
// ═══════════════════════════════════════════
function buildFilmStrip() {
    const track = $('filmstrip');
    if (!track) return;

    const holesTop = $('holesTop');
    const holesBottom = $('holesBottom');

    // Fill sprocket holes
    const holeCount = 80;
    [holesTop, holesBottom].forEach(row => {
        for (let i = 0; i < holeCount; i++) {
            const h = document.createElement('div');
            h.className = 'sprocket-hole';
            row.appendChild(h);
        }
    });

    // Double for seamless loop
    const doubled = [...IMAGE_FILES, ...IMAGE_FILES];
    doubled.forEach((file, i) => {
        const frame = document.createElement('div');
        frame.className = 'film-frame';
        frame.innerHTML = `<img src="${IMG_DIR}${enc(file)}" alt="" loading="lazy" />`;
        frame.addEventListener('click', () => openLightbox(i % IMAGE_FILES.length));
        track.appendChild(frame);
    });
}

// ═══════════════════════════════════════════
// WISHES TICKER
// ═══════════════════════════════════════════
function buildTicker() {
    const track = $('tickerTrack');
    if (!track) return;
    // Triple the content for a seamless loop
    const triple = [...TICKER_WISHES, ...TICKER_WISHES, ...TICKER_WISHES];
    triple.forEach(wish => {
        const el = document.createElement('span');
        el.className = 'ticker-item';
        el.textContent = wish;
        track.appendChild(el);
    });
}

// ═══════════════════════════════════════════
// LIGHTBOX
// ═══════════════════════════════════════════
let lbIndex = 0;

function openLightbox(index) {
    lbIndex = index;
    const lb = $('lightbox');
    const img = $('lbImg');
    const cap = $('lbCaption');
    img.src = IMG_DIR + enc(IMAGE_FILES[index]);
    img.alt = `Memória ${index + 1}`;
    cap.textContent = CAPTIONS[index % CAPTIONS.length];
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
}

window.lbClose = function (e) {
    if (e && e.target !== $('lightbox') && !e.target.classList.contains('lb-close')) return;
    $('lightbox').classList.remove('open');
    document.body.style.overflow = '';
};

window.lbNav = function (dir, e) {
    if (e) e.stopPropagation();
    const total = IMAGE_FILES.length;
    lbIndex = ((lbIndex + dir) % total + total) % total;
    const img = $('lbImg');
    img.style.opacity = '0';
    img.style.transform = 'scale(0.95)';
    img.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    setTimeout(() => {
        img.src = IMG_DIR + enc(IMAGE_FILES[lbIndex]);
        $('lbCaption').textContent = CAPTIONS[lbIndex % CAPTIONS.length];
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
    }, 200);
};

document.addEventListener('keydown', e => {
    const lb = $('lightbox');
    if (lb && lb.classList.contains('open')) {
        if (e.key === 'ArrowLeft') lbNav(-1, null);
        if (e.key === 'ArrowRight') lbNav(1, null);
        if (e.key === 'Escape') { lb.classList.remove('open'); document.body.style.overflow = ''; }
    }
});

// ═══════════════════════════════════════════
// CURSOR HEART TRAIL
// ═══════════════════════════════════════════
const HEARTS = ['💕', '✨', '💗', '🌸', '⭐', '✦', '💫'];
let lastHeart = 0;
document.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - lastHeart < 130 || Math.random() > 0.4) return;
    lastHeart = now;
    const h = document.createElement('div');
    h.className = 'cursor-heart';
    h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    h.style.left = e.clientX + 'px';
    h.style.top = e.clientY + 'px';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 900);
});

// ═══════════════════════════════════════════
//  ✦ ATACAMA EASTER EGG ✦
// ═══════════════════════════════════════════
let atacamaRaf = null;

// Southern Cross constellation (relative coords, normalized 0-1)
const SOUTHERN_CROSS = [
    { x: 0.62, y: 0.22 }, // Acrux (bottom)
    { x: 0.62, y: 0.14 }, // Gacrux (top)
    { x: 0.57, y: 0.18 }, // left
    { x: 0.67, y: 0.18 }, // right
    { x: 0.63, y: 0.16 }, // small fifth star
];
const SC_LINES = [[0, 1], [2, 3]]; // cross pattern

function initAtacamaCanvas() {
    const canvas = $('atacamaCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const count = Math.floor((canvas.width * canvas.height) / 900);
    const stars = Array.from({ length: count }, () => {
        const bright = Math.random() < 0.06;
        return {
            x: rand(0, canvas.width),
            y: rand(0, canvas.height * 0.7),
            r: bright ? rand(1.5, 3.2) : rand(0.15, 1.1),
            alpha: bright ? rand(0.7, 1) : rand(0.25, 0.85),
            speed: rand(0.0003, 0.0016),
            phase: rand(0, Math.PI * 2),
            bright,
            col: bright
                ? ['#fff', '#ffe8d0', '#d0d8ff', '#ffffe0'][randi(0, 3)]
                : '#e0d8c8',
        };
    });

    // Build southern cross in absolute coords
    const scStars = SOUTHERN_CROSS.map(s => ({
        x: s.x * canvas.width,
        y: s.y * canvas.height,
    }));

    // Shooting stars queue
    const shoots = [];
    let shootTick = 0;
    let conAlpha = 0; // constellation fade-in
    let scAlpha = 0; // southern cross fade-in (delayed more)

    function spawn() {
        shoots.push({
            x: rand(canvas.width * 0.05, canvas.width * 0.95),
            y: rand(10, canvas.height * 0.35),
            vx: rand(5, 11) * (Math.random() < 0.5 ? 1 : -1),
            vy: rand(2, 6),
            len: rand(90, 220),
            a: 1,
        });
    }

    // Build constellation lines between nearby bright stars
    const bright = stars.filter(s => s.bright).slice(0, 40);
    const lines = [];
    for (let i = 0; i < bright.length && lines.length < 22; i++) {
        for (let j = i + 1; j < bright.length && lines.length < 22; j++) {
            const dx = bright[i].x - bright[j].x;
            const dy = bright[i].y - bright[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 170 && d > 45) lines.push([bright[i], bright[j]]);
        }
    }

    function draw(t) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Sky gradient
        const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
        sky.addColorStop(0, '#03000a');
        sky.addColorStop(0.5, '#0d021e');
        sky.addColorStop(1, '#180332');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // General stars
        stars.forEach(s => {
            const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = hexRgba(s.col, a);
            ctx.fill();
            if (s.bright && s.r > 2) {
                const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 7);
                g.addColorStop(0, hexRgba(s.col, a * 0.4));
                g.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r * 7, 0, Math.PI * 2);
                ctx.fillStyle = g;
                ctx.fill();
            }
        });

        // Random constellation lines
        conAlpha = Math.min(conAlpha + 0.0015, 0.2);
        ctx.save();
        ctx.globalAlpha = conAlpha;
        ctx.strokeStyle = 'rgba(160,140,255,1)';
        ctx.lineWidth = 0.5;
        lines.forEach(([a, b]) => {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        });
        ctx.restore();

        // Southern Cross (brighter, labeled)
        scAlpha = Math.min(scAlpha + 0.001, 0.9);
        ctx.save();
        ctx.globalAlpha = scAlpha * 0.7;
        ctx.strokeStyle = 'rgba(200,200,255,1)';
        ctx.lineWidth = 1;
        SC_LINES.forEach(([ai, bi]) => {
            ctx.beginPath();
            ctx.moveTo(scStars[ai].x, scStars[ai].y);
            ctx.lineTo(scStars[bi].x, scStars[bi].y);
            ctx.stroke();
        });
        ctx.restore();
        // SC star points
        scStars.forEach((s, i) => {
            const pulse = 0.7 + 0.3 * Math.sin(t * 0.002 + i);
            ctx.beginPath();
            ctx.arc(s.x, s.y, i === 0 ? 3.5 : 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,230,${scAlpha * pulse})`;
            ctx.fill();
            const g2 = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 14);
            g2.addColorStop(0, `rgba(180,180,255,${scAlpha * 0.5 * pulse})`);
            g2.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.beginPath(); ctx.arc(s.x, s.y, 14, 0, Math.PI * 2);
            ctx.fillStyle = g2; ctx.fill();
        });
        // SC label
        if (scAlpha > 0.3) {
            ctx.save();
            ctx.globalAlpha = (scAlpha - 0.3) / 0.7 * 0.5;
            ctx.font = '11px Lato, sans-serif';
            ctx.fillStyle = 'rgba(200,200,255,1)';
            ctx.letterSpacing = '2px';
            ctx.fillText('Cruzeiro do Sul', scStars[0].x + 12, scStars[0].y + 6);
            ctx.restore();
        }

        // Shooting stars
        shootTick++;
        if (shootTick % 140 === 0) spawn();
        for (let i = shoots.length - 1; i >= 0; i--) {
            const s = shoots[i];
            s.x += s.vx; s.y += s.vy; s.a -= 0.02;
            if (s.a <= 0) { shoots.splice(i, 1); continue; }
            const tailX = s.x - s.vx * (s.len / 8);
            const tailY = s.y - s.vy * (s.len / 8);
            const tail = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
            tail.addColorStop(0, 'rgba(255,255,255,0)');
            tail.addColorStop(1, `rgba(255,255,255,${s.a})`);
            ctx.beginPath(); ctx.moveTo(tailX, tailY); ctx.lineTo(s.x, s.y);
            ctx.strokeStyle = tail; ctx.lineWidth = 2; ctx.stroke();
            // head
            const hg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 7);
            hg.addColorStop(0, `rgba(255,255,255,${s.a})`);
            hg.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.beginPath(); ctx.arc(s.x, s.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = hg; ctx.fill();
        }

        atacamaRaf = requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
}

function hexRgba(hex, alpha) {
    if (!hex || hex[0] !== '#') return `rgba(232,220,200,${alpha})`;
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}

// ── Typewriter ────────────────────────────
function runTypewriter(lines, el, onDone) {
    el.innerHTML = '';
    let li = 0, ci = 0;

    function typeLine() {
        if (li >= lines.length) { if (onDone) onDone(); return; }
        const line = lines[li];
        const p = document.createElement('p');
        el.appendChild(p);
        ci = 0;
        const iv = setInterval(() => {
            p.textContent = line.slice(0, ++ci);
            if (ci >= line.length) {
                clearInterval(iv);
                li++;
                setTimeout(typeLine, li < lines.length ? 650 : 0);
            }
        }, 46);
    }

    typeLine();
}

// ── Confetti ──────────────────────────────
function launchConfetti() {
    const colors = ['#e05577', '#f4a8be', '#d4a94a', '#ffe49a', '#c864d8', '#a040d0', '#ff8080'];
    for (let i = 0; i < 80; i++) {
        const el = document.createElement('div');
        el.className = 'confetti-piece';
        const size = rand(6, 14);
        el.style.cssText = `
      left: ${rand(20, 80)}%;
      top: -20px;
      width: ${size}px;
      height: ${size * rand(0.5, 1.5)}px;
      background: ${colors[randi(0, colors.length - 1)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation-duration: ${rand(2.5, 5)}s;
      animation-delay: ${rand(0, 1.5)}s;
    `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 6000);
    }
    // Also a few heart emojis
    for (let i = 0; i < 12; i++) {
        const h = document.createElement('div');
        h.className = 'confetti-piece';
        h.textContent = ['💕', '💗', '💍', '✨', '🌹'][randi(0, 4)];
        h.style.cssText = `
      left: ${rand(15, 85)}%; top: -40px; font-size: ${rand(1, 2)}rem;
      animation-duration: ${rand(3, 6)}s; animation-delay: ${rand(0, 2)}s;
      background: none;
    `;
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 8000);
    }
}

// ── Open Atacama ──────────────────────────
function openAtacama() {
    const el = $('atacama');
    el.classList.remove('hidden');
    el.classList.add('entering');
    document.body.style.overflow = 'hidden';

    initAtacamaCanvas();

    setTimeout(() => {
        const box = $('proposalBox');
        box.classList.remove('hidden');

        runTypewriter(PROPOSAL_LINES, $('proposalText'), () => {
            setTimeout(() => {
                const ring = $('proposalRing');
                ring.classList.remove('hidden');
                launchConfetti();
            }, 500);

            setTimeout(() => {
                $('proposalNames').classList.remove('hidden');
            }, 1800);

            setTimeout(() => {
                $('proposalForever').classList.remove('hidden');
            }, 2800);

            setTimeout(() => {
                $('proposalClose').classList.remove('hidden');
            }, 3800);
        });
    }, 2500);
}

window.closeAtacama = function () {
    const el = $('atacama');
    el.style.transition = 'opacity 1s ease';
    el.style.opacity = '0';
    if (atacamaRaf) { cancelAnimationFrame(atacamaRaf); atacamaRaf = null; }
    setTimeout(() => {
        el.classList.add('hidden');
        el.style.opacity = '';
        el.style.transition = '';
        document.body.style.overflow = '';
        [$('proposalBox'), $('proposalRing'), $('proposalNames'), $('proposalForever'), $('proposalClose')]
            .forEach(el => el && el.classList.add('hidden'));
        $('proposalText').innerHTML = '';
    }, 1000);
};

// ═══════════════════════════════════════════
// TRIGGERS for Easter Egg
// ═══════════════════════════════════════════

// 1) Hold ◐ moon 3 seconds
function initMoonTrigger() {
    const moon = $('moonTrigger');
    const ring = $('ringFill');
    const CIRC = 163.4; // 2π×26
    const HOLD = 3000;
    let holdTimer = null, startTime = null;

    function start() {
        moon.classList.add('holding');
        startTime = Date.now();
        holdTimer = setInterval(() => {
            const p = Math.min((Date.now() - startTime) / HOLD, 1);
            ring.style.strokeDashoffset = CIRC * (1 - p);
            if (p >= 1) {
                clearInterval(holdTimer);
                moon.classList.remove('holding');
                ring.style.strokeDashoffset = CIRC;
                openAtacama();
            }
        }, 30);
    }

    function cancel() {
        if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
        moon.classList.remove('holding');
        ring.style.strokeDashoffset = CIRC;
    }

    moon.addEventListener('mousedown', start);
    moon.addEventListener('touchstart', start, { passive: true });
    ['mouseup', 'mouseleave', 'touchend'].forEach(ev => moon.addEventListener(ev, cancel));
}

// 2) Type "ATAKAMA"
(function initTyped() {
    const SECRET = 'ATAKAMA';
    let buf = '';
    document.addEventListener('keydown', e => {
        if ($('lightbox').classList.contains('open')) return;
        if (!$('atacama').classList.contains('hidden')) return;
        buf = (buf + e.key.toUpperCase()).slice(-SECRET.length);
        if (buf === SECRET) { buf = ''; openAtacama(); }
    });
})();

// ═══════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    initStarCanvas();
    initPetals();
    initOpeningSparkles();
    initOpening();
    buildPolaroidWall();
    buildFilmStrip();
    buildTicker();
    buildPhotoGrid();
    initMoonTrigger();
});
