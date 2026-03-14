import { useState, useCallback, useEffect, useRef } from 'react';
import Opening from './components/Opening';
import Header from './components/Header';
import Stats from './components/Stats';
import UploadSection from './components/UploadSection';
import GallerySection from './components/GallerySection';
import Lightbox from './components/Lightbox';
import AtacamaEasterEgg from './components/AtacamaEasterEgg';
import StarCanvas from './components/StarCanvas';
import Petals from './components/Petals';
import { loadUploads } from './utils/uploadStorage';
import { IMAGE_FILES } from './data/gallery';

const ATACAMA_SECRET = 'ATAKAMA';

export default function App() {
  const [open, setOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [atacamaOpen, setAtacamaOpen] = useState(false);
  const [uploads, setUploads] = useState(loadUploads);
  const keyBuf = useRef('');

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxOpen || atacamaOpen) return;
      if (!open) return;
      keyBuf.current = (keyBuf.current + e.key.toUpperCase()).slice(-ATACAMA_SECRET.length);
      if (keyBuf.current === ATACAMA_SECRET) {
        keyBuf.current = '';
        setAtacamaOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lightboxOpen, atacamaOpen]);

  const handleOpenContent = useCallback(() => setOpen(true), []);

  const handleOpenLightbox = useCallback((index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const handleLightboxClose = useCallback((nextIndex) => {
    if (nextIndex === null) setLightboxOpen(false);
    else setLightboxIndex(nextIndex);
  }, []);

  const refreshUploads = useCallback(() => setUploads(loadUploads()), []);

  return (
    <>
      <StarCanvas />
      <Petals />
      {!open && <Opening onOpen={handleOpenContent} />}
      {open && (
        <div className="main-content">
          <div className="float-sticker float-sticker-tl" aria-hidden>💕</div>
          <div className="float-sticker float-sticker-tr" aria-hidden>✨</div>
          <Header onAtacamaOpen={() => setAtacamaOpen(true)} />
          <Stats />
          <UploadSection
            uploads={uploads}
            onUploadsChange={refreshUploads}
            onItemClick={(item) => {
              const idx = uploads.findIndex((u) => u.id === item.id);
              if (idx >= 0) handleOpenLightbox(IMAGE_FILES.length + idx);
            }}
          />
          <GallerySection uploads={uploads} onOpenLightbox={handleOpenLightbox} />
          <Lightbox
            index={lightboxIndex}
            open={lightboxOpen}
            onClose={handleLightboxClose}
            uploads={uploads}
          />
          <AtacamaEasterEgg open={atacamaOpen} onClose={() => setAtacamaOpen(false)} />
        </div>
      )}
    </>
  );
}
