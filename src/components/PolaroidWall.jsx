export default function PolaroidWall({ list = [], onOpenLightbox }) {
  return (
    <section className="polaroid-section" aria-label="Galeria em parede de polaroids">
      <div className="polaroid-wall">
        {list.map((item, i) => (
          <button
            key={i}
            type="button"
            className={`polaroid ${item.size || ''}`}
            onClick={() => onOpenLightbox?.(i)}
            aria-label={item.caption}
          >
            <div className="polaroid-img-wrap">
              <img
                src={item.src}
                alt=""
                loading={i < 8 ? 'eager' : 'lazy'}
              />
            </div>
            <p className="polaroid-caption">{item.caption}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
