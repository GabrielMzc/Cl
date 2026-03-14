import { useRef, useCallback } from 'react';

const HOLD_MS = 10000;

export default function Header({ onAtacamaOpen }) {
  const holdTimer = useRef(null);
  const startTime = useRef(null);

  const cancel = useCallback(() => {
    if (holdTimer.current) {
      clearInterval(holdTimer.current);
      holdTimer.current = null;
    }
    document.getElementById('moon-trigger')?.classList.remove('holding');
  }, []);

  const start = useCallback(() => {
    if (!onAtacamaOpen) return;
    document.getElementById('moon-trigger')?.classList.add('holding');
    startTime.current = Date.now();
    holdTimer.current = setInterval(() => {
      const p = Math.min((Date.now() - startTime.current) / HOLD_MS, 1);
      if (p >= 1) {
        cancel();
        onAtacamaOpen();
      }
    }, 30);
  }, [onAtacamaOpen, cancel]);

  return (
    <header className="site-header">
      <div className="header-line" />
      <div className="header-center">
        <div
          id="moon-trigger"
          className="moon-trigger"
          role="button"
          tabIndex={0}
          aria-label=""
          onMouseDown={start}
          onMouseLeave={cancel}
          onMouseUp={cancel}
          onTouchStart={start}
          onTouchEnd={cancel}
          onTouchCancel={cancel}
        >
          <span className="moon-glyph" aria-hidden>◐</span>
        </div>
        <div className="header-titles">
          <span className="header-kicker">✦ Uma história de amor ✦</span>
          <h1 className="header-h1">Nossas Memórias</h1>
          <p className="header-sub">clique em cada foto para viver o momento de perto</p>
        </div>
      </div>
      <div className="header-line" />
    </header>
  );
}
