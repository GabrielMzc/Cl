import { useState, useCallback } from 'react';

export default function GalleryStack3D({ list, onOpenLightbox }) {
  const [index, setIndex] = useState(0);
  const total = list.length;

  const go = useCallback(
    (dir) => {
      setIndex((i) => ((i + dir) % total + total) % total);
    },
    [total]
  );

  if (total === 0) return null;

  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;
  const current = list[index];

  return (
    <section className="gallery-stack3d" aria-label="Galeria em destaque 3D">
      <div className="gallery-stack3d-scene">
        <div
          className="gallery-stack3d-card gallery-stack3d-prev"
          onClick={() => go(-1)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && go(-1)}
          aria-label="Foto anterior"
        >
          <img src={list[prevIndex].src} alt="" />
        </div>
        <div
          className="gallery-stack3d-card gallery-stack3d-next"
          onClick={() => go(1)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && go(1)}
          aria-label="Próxima foto"
        >
          <img src={list[nextIndex].src} alt="" />
        </div>
        <button
          type="button"
          className="gallery-stack3d-card gallery-stack3d-current"
          onClick={() => onOpenLightbox?.(index)}
          aria-label={current.caption}
        >
          <img src={current.src} alt="" />
          <span className="gallery-stack3d-caption">{current.caption}</span>
        </button>
      </div>
      <div className="gallery-stack3d-nav">
        <button type="button" className="gallery-stack3d-btn prev" onClick={() => go(-1)} aria-label="Anterior">
          ‹
        </button>
        <span className="gallery-stack3d-counter">{index + 1} / {total}</span>
        <button type="button" className="gallery-stack3d-btn next" onClick={() => go(1)} aria-label="Próximo">
          ›
        </button>
      </div>
    </section>
  );
}
