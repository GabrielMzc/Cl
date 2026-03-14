import { useState, useEffect, useRef, useCallback } from 'react';
import AtacamaCanvas from './AtacamaCanvas';
import { PROPOSAL_LINES } from '../data/atacama';

const rand = (a, b) => Math.random() * (b - a) + a;
const randi = (a, b) => Math.floor(rand(a, b + 1));

function launchConfetti() {
  const colors = ['#e05577', '#f4a8be', '#d4a94a', '#ffe49a', '#c864d8', '#a040d0', '#ff8080'];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size = rand(6, 14);
    el.style.cssText = `
      left: ${rand(20, 80)}%; top: -20px;
      width: ${size}px; height: ${size * rand(0.5, 1.5)}px;
      background: ${colors[randi(0, colors.length - 1)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation-duration: ${rand(2.5, 5)}s; animation-delay: ${rand(0, 1.5)}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  }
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

export default function AtacamaEasterEgg({ open, onClose }) {
  const [phase, setPhase] = useState('idle');
  const [showBox, setShowBox] = useState(false);
  const [displayLines, setDisplayLines] = useState([]);
  const [showRing, setShowRing] = useState(false);
  const [showNames, setShowNames] = useState(false);
  const [showForever, setShowForever] = useState(false);
  const [showClose, setShowClose] = useState(false);
  const lineIdx = useRef(0);
  const charIdx = useRef(0);
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setPhase('entering');
    setShowBox(false);
    setDisplayLines([]);
    setShowRing(false);
    setShowNames(false);
    setShowForever(false);
    setShowClose(false);
    lineIdx.current = 0;
    charIdx.current = 0;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => setShowBox(true), 2500);
    return () => {
      clearTimeout(t);
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!showBox || lineIdx.current >= PROPOSAL_LINES.length) return;
    const lines = PROPOSAL_LINES;

    const tick = () => {
      const line = lines[lineIdx.current];
      if (!line) return;
      charIdx.current += 1;
      setDisplayLines((prev) => {
        const next = [...prev];
        next[lineIdx.current] = line.slice(0, charIdx.current);
        return next;
      });
      if (charIdx.current >= line.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        lineIdx.current += 1;
        charIdx.current = 0;
        if (lineIdx.current < lines.length) {
          timeoutRef.current = setTimeout(() => {
            intervalRef.current = setInterval(tick, 46);
          }, 650);
        } else {
          setTimeout(() => setShowRing(true), 500);
          setTimeout(() => launchConfetti(), 500);
          setTimeout(() => setShowNames(true), 1800);
          setTimeout(() => setShowForever(true), 2800);
          setTimeout(() => setShowClose(true), 3800);
        }
      }
    };

    intervalRef.current = setInterval(tick, 46);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [showBox]);

  const handleClose = useCallback(() => {
    setPhase('exiting');
    setTimeout(() => {
      onClose?.();
      setPhase('idle');
    }, 1000);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      className={`atacama-overlay ${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label="Atacama — proposta"
    >
      <AtacamaCanvas />
      <div className="atacama-milky-way" aria-hidden />
      {showBox && (
        <div className="atacama-proposal-box">
          <div className="atacama-proposal-text">
            {displayLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          {showRing && (
            <div className="atacama-proposal-ring">
              <div className="atacama-ring-gem-wrap">
                <div className="atacama-ring-gem" />
                <div className="atacama-ring-gem-shine" />
                <div className="atacama-ring-band" />
              </div>
            </div>
          )}
          {showNames && (
            <div className="atacama-proposal-names">
              <span className="atacama-p-name-him">Ele</span>
              <span className="atacama-p-heart" aria-hidden>💕</span>
              <span className="atacama-p-name-her">Ela</span>
            </div>
          )}
          {showForever && (
            <div className="atacama-proposal-forever">
              <span className="atacama-pf-text">para sempre</span>
              <span className="atacama-pf-inf" aria-hidden>∞</span>
            </div>
          )}
          {showClose && (
            <div className="atacama-proposal-close">
              <button type="button" className="atacama-p-close-btn" onClick={handleClose}>
                Fechar
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
