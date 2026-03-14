import { useEffect, useRef } from 'react';

const rand = (a, b) => Math.random() * (b - a) + a;
const randi = (a, b) => Math.floor(rand(a, b + 1));
const hexRgba = (hex, alpha) => {
  if (!hex || hex[0] !== '#') return `rgba(232,220,200,${alpha})`;
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

const SOUTHERN_CROSS = [
  { x: 0.62, y: 0.22 },
  { x: 0.62, y: 0.14 },
  { x: 0.57, y: 0.18 },
  { x: 0.67, y: 0.18 },
  { x: 0.63, y: 0.16 },
];
const SC_LINES = [[0, 1], [2, 3]];

export default function AtacamaCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let stars = [];
    let scStars = [];
    let lines = [];
    let shoots = [];
    let conAlpha = 0;
    let scAlpha = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.floor((canvas.width * canvas.height) / 900);
      stars = Array.from({ length: count }, () => {
        const bright = Math.random() < 0.06;
        return {
          x: rand(0, canvas.width),
          y: rand(0, canvas.height * 0.7),
          r: bright ? rand(1.5, 3.2) : rand(0.15, 1.1),
          alpha: rand(0.25, 0.9),
          speed: rand(0.0003, 0.0016),
          phase: rand(0, Math.PI * 2),
          bright,
          col: bright ? ['#fff', '#ffe8d0', '#d0d8ff', '#ffffe0'][randi(0, 3)] : '#e0d8c8',
        };
      });
      scStars = SOUTHERN_CROSS.map((s) => ({
        x: s.x * canvas.width,
        y: s.y * canvas.height,
      }));
      const bright = stars.filter((s) => s.bright).slice(0, 40);
      lines = [];
      for (let i = 0; i < bright.length && lines.length < 22; i++) {
        for (let j = i + 1; j < bright.length && lines.length < 22; j++) {
          const dx = bright[i].x - bright[j].x;
          const dy = bright[i].y - bright[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 170 && d > 45) lines.push([bright[i], bright[j]]);
        }
      }
    };

    const spawnShoot = () => {
      shoots.push({
        x: rand(canvas.width * 0.05, canvas.width * 0.95),
        y: rand(10, canvas.height * 0.35),
        vx: rand(5, 11) * (Math.random() < 0.5 ? 1 : -1),
        vy: rand(2, 6),
        len: rand(90, 220),
        a: 1,
      });
    };

    let shootTick = 0;
    const draw = (t) => {
      if (!ctx || !canvas.width) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
      sky.addColorStop(0, '#03000a');
      sky.addColorStop(0.5, '#0d021e');
      sky.addColorStop(1, '#180332');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((s) => {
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

      conAlpha = Math.min(conAlpha + 0.0015, 0.2);
      ctx.save();
      ctx.globalAlpha = conAlpha;
      ctx.strokeStyle = 'rgba(160,140,255,1)';
      ctx.lineWidth = 0.5;
      lines.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });
      ctx.restore();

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
      scStars.forEach((s, i) => {
        const pulse = 0.7 + 0.3 * Math.sin(t * 0.002 + i);
        ctx.beginPath();
        ctx.arc(s.x, s.y, i === 0 ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,230,${scAlpha * pulse})`;
        ctx.fill();
      });

      shootTick++;
      if (shootTick % 140 === 0) spawnShoot();
      for (let i = shoots.length - 1; i >= 0; i--) {
        const s = shoots[i];
        s.x += s.vx;
        s.y += s.vy;
        s.a -= 0.02;
        if (s.a <= 0) {
          shoots.splice(i, 1);
          continue;
        }
        const tailX = s.x - s.vx * (s.len / 8);
        const tailY = s.y - s.vy * (s.len / 8);
        const tail = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        tail.addColorStop(0, 'rgba(255,255,255,0)');
        tail.addColorStop(1, `rgba(255,255,255,${s.a})`);
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = tail;
        ctx.lineWidth = 2;
        ctx.stroke();
        const hg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 7);
        hg.addColorStop(0, `rgba(255,255,255,${s.a})`);
        hg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.beginPath();
        ctx.arc(s.x, s.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = hg;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="atacama-canvas" aria-hidden />;
}
