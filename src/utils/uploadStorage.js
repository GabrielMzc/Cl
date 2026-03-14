import { STORAGE_KEY_UPLOADS, MAX_UPLOADS, MAX_IMAGE_SIZE, JPEG_QUALITY } from '../data/gallery';

/** @typedef {{ id: string; dataUrl: string; text: string }} UploadItem */

/**
 * Comprime imagem para base64 (redimensiona e JPEG) para caber no localStorage.
 * @param {File} file
 * @returns {Promise<string>} dataURL
 */
export function compressImageForStorage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement('canvas');
      let { width, height } = img;
      if (width > MAX_IMAGE_SIZE || height > MAX_IMAGE_SIZE) {
        if (width > height) {
          height = (height / width) * MAX_IMAGE_SIZE;
          width = MAX_IMAGE_SIZE;
        } else {
          width = (width / height) * MAX_IMAGE_SIZE;
          height = MAX_IMAGE_SIZE;
        }
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context not available'));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
      resolve(dataUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };
    img.src = url;
  });
}

/**
 * @returns {UploadItem[]}
 */
export function loadUploads() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_UPLOADS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * @param {UploadItem[]} items
 */
export function saveUploads(items) {
  try {
    localStorage.setItem(STORAGE_KEY_UPLOADS, JSON.stringify(items));
  } catch (e) {
    console.warn('localStorage full or unavailable:', e);
  }
}

export { MAX_UPLOADS };
