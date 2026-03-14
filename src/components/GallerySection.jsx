import { useMemo, useState } from 'react';
import { buildGalleryList } from '../data/gallery';
import GalleryViewSwitcher, { VIEW_WALL, VIEW_SLIDESHOW, VIEW_STACK_3D } from './GalleryViewSwitcher';
import PolaroidWall from './PolaroidWall';
import GallerySlideshow from './GallerySlideshow';
import GalleryStack3D from './GalleryStack3D';

export default function GallerySection({ uploads, onOpenLightbox }) {
  const [viewMode, setViewMode] = useState(VIEW_WALL);
  const list = useMemo(() => buildGalleryList(uploads), [uploads]);

  return (
    <section className="gallery-section" aria-label="Galeria de fotos">
      <GalleryViewSwitcher value={viewMode} onChange={setViewMode} />
      {viewMode === VIEW_WALL && (
        <PolaroidWall list={list} onOpenLightbox={onOpenLightbox} />
      )}
      {viewMode === VIEW_SLIDESHOW && (
        <GallerySlideshow list={list} onOpenLightbox={onOpenLightbox} />
      )}
      {viewMode === VIEW_STACK_3D && (
        <GalleryStack3D list={list} onOpenLightbox={onOpenLightbox} />
      )}
    </section>
  );
}
