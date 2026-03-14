import { useEffect, useState } from 'react';
import { getTotalDaysTogether } from '../data/dates';

export default function Stats() {
  const [days, setDays] = useState(0);
  const [mounted, setMounted] = useState(false);
  const target = getTotalDaysTogether();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const step = Math.max(1, Math.ceil(target / 50));
    let n = 0;
    const t = setInterval(() => {
      n = Math.min(n + step, target);
      setDays(n);
      if (n >= target) clearInterval(t);
    }, 30);
    return () => clearInterval(t);
  }, [mounted, target]);

  return (
    <section className="stats-section" aria-label="Nossa história em números">
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon" aria-hidden>🌙</span>
          <div className="stat-number">{days}</div>
          <div className="stat-label">dias ao seu lado</div>
        </div>
        <div className="stat-card">
          <span className="stat-icon" aria-hidden>💕</span>
          <div className="stat-number">∞</div>
          <div className="stat-label">momentos especiais</div>
        </div>
        <div className="stat-card highlight-stat">
          <span className="stat-icon" aria-hidden>✨</span>
          <div className="stat-number">1</div>
          <div className="stat-label">vida juntos</div>
        </div>
      </div>
    </section>
  );
}
