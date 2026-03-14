import { useEffect, useRef } from 'react';

const rand = (a, b) => Math.random() * (b - a) + a;

export default function StarCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.floor((canvas.width * canvas.height) / 4000);
      stars = Array.from({ length: count }, () => ({
        x: rand(0, canvas.width),
        y: rand(0, canvas.height),
        r: rand(0.2, 1.4),
        alpha: rand(0.2, 0.85),
        speed: rand(0.0003, 0.002),
        phase: rand(0, Math.PI * 2),
        px: rand(-1, 1),
        py: rand(-1, 1),
      }));
    };

    const draw = (t) => {
      if (!ctx || !canvas.width) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x: mx, y: my } = mouseRef.current;
      stars.forEach((s) => {
        const px = s.x + s.px * (mx - 0.5) * 16;
        const py = s.y + s.py * (my - 0.5) * 16;
        const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232,220,200,${a})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    const onMouse = (e) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouse);
    resize();
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return <canvas ref={canvasRef} className="star-canvas" aria-hidden />;
}
