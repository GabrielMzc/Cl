import { useMemo } from 'react';

const rand = (a, b) => Math.random() * (b - a) + a;
const EMOJIS = ['🌸', '🌹', '🌷', '✨', '💕', '💫', '🌺', '⭐'];

export default function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        emoji: EMOJIS[i % EMOJIS.length],
        left: rand(0, 100),
        duration: rand(10, 20),
        delay: -rand(0, 20),
        size: rand(0.6, 1.2),
      })),
    []
  );

  return (
    <div className="petals" aria-hidden>
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            fontSize: `${p.size}rem`,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}
