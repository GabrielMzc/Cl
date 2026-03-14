import { useState, useCallback } from 'react';
import { loadUploads, saveUploads, compressImageForStorage, MAX_UPLOADS } from '../utils/uploadStorage';

/** @typedef {{ id: string; dataUrl: string; text: string }} UploadItem */

export default function UploadSection({ uploads = [], onUploadsChange, onItemClick }) {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const persist = useCallback(
    (next) => {
      const nextList = typeof next === 'function' ? next(uploads) : next;
      saveUploads(nextList);
      onUploadsChange?.();
    },
    [uploads, onUploadsChange]
  );

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || uploads.length >= MAX_UPLOADS) return;
    setError('');
    setLoading(true);
    try {
      const dataUrl = await compressImageForStorage(file);
      const item = {
        id: crypto.randomUUID(),
        dataUrl,
        text: text.trim() || 'Nossa memória 💕',
      };
      persist([...uploads, item]);
      setFile(null);
      setText('');
      e.target.reset();
    } catch (err) {
      setError('Não foi possível processar a imagem. Tente outra.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (id) => {
    persist(uploads.filter((u) => u.id !== id));
  };

  return (
    <section className="uploads-section" aria-labelledby="uploads-title">
      <h2 id="uploads-title" className="uploads-title">
        Nossas memórias
      </h2>
      <p className="uploads-subtitle">
        Adicione uma foto e uma mensagem para guardar neste cantinho.
      </p>
      <form className="upload-form" onSubmit={handleSubmit}>
        <label htmlFor="upload-photo" className="upload-label">Escolha uma foto</label>
        <div className={`upload-file-wrap ${file ? 'has-file' : ''}`}>
          <input
            id="upload-photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            disabled={uploads.length >= MAX_UPLOADS}
            className="upload-file-input"
            aria-describedby={uploads.length >= MAX_UPLOADS ? 'upload-limit' : undefined}
          />
          <span className="upload-file-text">
            {file ? file.name : 'Arraste aqui ou clique para escolher'}
          </span>
          <span className="upload-file-icon" aria-hidden>📷</span>
        </div>
        <label htmlFor="upload-text" className="upload-label">O que essa foto significa pra você?</label>
        <input
          id="upload-text"
          type="text"
          placeholder="Um momento nosso, uma frase, um sentimento..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
          className="upload-text-input"
          aria-label="Mensagem da foto"
        />
        <span className="upload-char-count">{text.length}/200</span>
        {error && <p role="alert" className="upload-error">{error}</p>}
        <button
          type="submit"
          className="upload-btn"
          disabled={!file || loading || uploads.length >= MAX_UPLOADS}
        >
          <span className="upload-btn-icon">{loading ? '⋯' : '♥'}</span>
          <span className="upload-btn-text">
            {loading ? 'Guardando...' : 'Guardar nesta galeria'}
          </span>
        </button>
      </form>
      <p id="upload-limit" className="uploads-hint">
        {uploads.length >= MAX_UPLOADS
          ? `Você já guardou ${MAX_UPLOADS} fotos aqui. Remova uma para adicionar outra.`
          : 'As fotos ficam salvas só neste dispositivo.'}
      </p>
      {uploads.length > 0 && (
        <div className="uploads-list">
          {uploads.map((item) => (
            <article key={item.id} className="upload-card">
              <button
                type="button"
                className="upload-card-remove"
                onClick={() => handleRemove(item.id)}
                aria-label="Remover foto"
              >
                ×
              </button>
              <button
                type="button"
                className="upload-card-img-wrap"
                style={{ display: 'block', width: '100%', border: 'none', cursor: 'pointer', padding: 0 }}
                onClick={() => onItemClick?.(item)}
                aria-label={item.text}
              >
                <img src={item.dataUrl} alt="" />
              </button>
              <p className="upload-card-caption">{item.text}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
