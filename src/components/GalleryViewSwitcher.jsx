export const VIEW_WALL = 'wall';
export const VIEW_SLIDESHOW = 'slideshow';
export const VIEW_STACK_3D = 'stack3d';

const OPTIONS = [
  { value: VIEW_WALL, label: 'Parede', icon: '🖼️' },
  { value: VIEW_SLIDESHOW, label: 'Slides', icon: '▶️' },
  { value: VIEW_STACK_3D, label: 'Pilha 3D', icon: '✨' },
];

export default function GalleryViewSwitcher({ value, onChange }) {
  return (
    <div className="gallery-view-switcher" role="tablist" aria-label="Forma de visualizar a galeria">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="tab"
          aria-selected={value === opt.value}
          aria-label={opt.label}
          className={`gallery-view-btn ${value === opt.value ? 'active' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          <span className="gallery-view-btn-icon" aria-hidden>{opt.icon}</span>
          <span className="gallery-view-btn-label">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
