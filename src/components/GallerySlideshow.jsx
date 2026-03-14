import { useState, useEffect, useCallback } from 'react';

export default function GallerySlideshow({ list, onOpenLightbox }) {
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const total = list.length;

  const go = useCallback(
    (dir) => {
      setIndex((i) => ((i + dir) % total + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (!autoplay || total === 0) return;
    const t = setInterval(() => go(1), 4000);
    return () => clearInterval(t);
  }, [autoplay, total, go]);

  if (total === 0) return null;

  const item = list[index];

  return (
    <section className="gallery-slideshow" aria-label="Slideshow da galeria">
      <div className="gallery-slideshow-stage">
        <button
          type="button"
          className="gallery-slideshow-arrow gallery-slideshow-prev"
          onClick={() => go(-1)}
          aria-label="Foto anterior"
        >
          ‹
        </button>
        <button
          type="button"
          className="gallery-slideshow-slide"
          onClick={() => onOpenLightbox?.(index)}
          aria-label={item.caption}
        >
          <img src={item.src} alt="" />
          <p className="gallery-slideshow-caption">{item.caption}</p>
        </button>
        <button
          type="button"
          className="gallery-slideshow-arrow gallery-slideshow-next"
          onClick={() => go(1)}
          aria-label="Próxima foto"
        >
          ›
        </button>
      </div>
      <div className="gallery-slideshow-footer">
        <div className="gallery-slideshow-dots" role="tablist">
          {list.slice(0, Math.min(total, 15)).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Ir para foto ${i + 1}`}
              className={`gallery-slideshow-dot ${index === i ? 'active' : ''}`}
              onClick={() => setIndex(i)}
            />
          ))}
          {total > 15 && (
            <span className="gallery-slideshow-dot-extra">{index + 1} / {total}</span>
          )}
        </div>
        <button
          type="button"
          className={`gallery-slideshow-autoplay ${autoplay ? 'on' : ''}`}
          onClick={() => setAutoplay((a) => !a)}
          aria-pressed={autoplay}
          aria-label={autoplay ? 'Pausar slides' : 'Iniciar slides automático'}
        >
          {autoplay ? '⏸ Pausar' : '▶ Automático'}
        </button>
      </div>
    </section>
  );
}
