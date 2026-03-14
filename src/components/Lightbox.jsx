import { useEffect, useCallback, useMemo } from 'react';
import { IMAGE_FILES, CAPTIONS, IMG_DIR } from '../data/gallery';
import { loadUploads } from '../utils/uploadStorage';

function enc(s) {
  return encodeURIComponent(s);
}

function buildSlides(uploads) {
  const base = IMAGE_FILES.map((file, i) => ({
    src: IMG_DIR + enc(file),
    caption: CAPTIONS[i % CAPTIONS.length],
  }));
  const user = (uploads || []).map((u) => ({ src: u.dataUrl, caption: u.text }));
  return [...base, ...user];
}

export default function Lightbox({ index, open, onClose, uploads }) {
  const slides = useMemo(() => buildSlides(uploads), [uploads]);
  const slide = slides[index];
  const total = slides.length;

  const go = useCallback(
    (dir) => {
      const next = ((index + dir) % total + total) % total;
      onClose(next);
    },
    [index, total, onClose]
  );

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose(null);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose, go]);

  if (!open || !slide) return null;

  return (
    <div
      className="lightbox open"
      role="dialog"
      aria-modal="true"
      aria-label="Visualização da foto"
    >
      <div className="lightbox-backdrop" onClick={() => onClose(null)} aria-hidden />
      <div className="lightbox-content">
        <button
          type="button"
          className="lightbox-close"
          onClick={() => onClose(null)}
          aria-label="Fechar"
        >
          ×
        </button>
        <button
          type="button"
          className="lightbox-nav lightbox-prev"
          onClick={(e) => { e.stopPropagation(); go(-1); }}
          aria-label="Foto anterior"
        >
          ‹
        </button>
        <img src={slide.src} alt="" />
        <p className="lightbox-caption">{slide.caption}</p>
        <button
          type="button"
          className="lightbox-nav lightbox-next"
          onClick={(e) => { e.stopPropagation(); go(1); }}
          aria-label="Próxima foto"
        >
          ›
        </button>
      </div>
    </div>
  );
}
