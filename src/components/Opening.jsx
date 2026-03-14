import { useState, useMemo } from 'react';

const SPARKLES = ['✦', '✧', '⋆', '★', '◇', '✶', '·', '˚'];
const rand = (a, b) => Math.random() * (b - a) + a;

export default function Opening({ onOpen }) {
  const [dissolve, setDissolve] = useState(false);

  const sparkles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        char: SPARKLES[i % SPARKLES.length],
        left: rand(2, 96),
        top: rand(2, 96),
        size: rand(0.4, 1.1),
        duration: rand(4, 8),
        delay: -rand(0, 6),
      })),
    []
  );

  const handleClick = () => {
    setDissolve(true);
    setTimeout(() => onOpen(), 1100);
  };

  return (
    <div className={`opening ${dissolve ? 'dissolve' : ''}`} aria-hidden={dissolve}>
      <div className="opening-bg-vignette" aria-hidden />
      <div className="opening-bg-glow" aria-hidden />
      <div className="opening-sparkles" aria-hidden>
        {sparkles.map((s) => (
          <span
            key={s.id}
            className="opening-sparkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              fontSize: `${s.size}rem`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          >
            {s.char}
          </span>
        ))}
      </div>
      <div className="opening-inner">
        <span className="opening-symbol" aria-hidden>⊹</span>
        <div className="opening-name-wrap">
          <h1 className="opening-name">Para Você</h1>
          <div className="opening-name-glow" aria-hidden />
        </div>
        <p className="opening-whisper">meu amor, minha vida, minha escolha</p>
        <div className="opening-line" aria-hidden />
        <button type="button" className="open-btn" onClick={handleClick} aria-label="Abrir com amor">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span>Abrir com Amor</span>
        </button>
      </div>
      <p className="opening-quote">&quot;Você é minha maior aventura&quot;</p>
    </div>
  );
}
