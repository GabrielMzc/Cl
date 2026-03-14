export const IMG_DIR = '/img/';
export const IMAGE_FILES = [
  '17271838-CF49-4AAC-9BDC-6BE9DBC52D6C.jpg',
  '2B223312-237D-4817-918F-D0AF70F45E2E.jpg',
  '33db2d2a-a090-4024-b348-03db635299db.jpg',
  '520A4C12-6018-49F2-A036-ED709F81E559.jpg',
  '9D8C7B4B-F03E-4687-AC4F-933245E33B9A.jpg',
  'adf9e3a5-6c72-40f5-bce0-3b220ead16c4.jpg',
  'B0DE08E3-4734-4110-BC94-A5E712B16B04.jpg',
  'DFA2E63D-0D90-4D94-8AF9-0ABC058E599F.jpg',
  'IMG_4440.JPEG',
  'IMG_4444.JPEG',
  'IMG_4728.JPEG',
  'IMG_4866.JPEG',
  'IMG_4908.JPEG',
  'IMG_4955.JPEG',
  'IMG_4992.JPEG',
  'IMG_5070.JPEG',
  'IMG_5079.JPEG',
  'IMG_5090.JPEG',
];

export const CAPTIONS = [
  'Esse sorriso me prendeu desde o primeiro dia 💕',
  'Você transforma qualquer lugar em lar 🌹',
  'Cada momento ao seu lado é único',
  'Olhando pra você: que sorte a minha 🥹',
  'Você é meu lugar favorito no mundo',
  'Com você o tempo para e o coração acelera',
  'Tudo que eu nunca soube que precisava 🌸',
  'Minha pessoa favorita, meu amor favorito ✨',
  'Impossível não sorrir quando você está perto',
  'Você faz tudo mais bonito, inclusive minha vida 💞',
  'Cada foto sua é um poema',
  'A resposta pra perguntas que eu nem sabia que tinha 🌷',
  'Te amo todos os dias que me restarem 💍',
  'Meu conto de fadas preferido 📖',
  'Com você, dias nublados parecem ensolarados ☀️',
  'Meu coração te escolheu antes de eu perceber',
  'Você tem o jeito mais lindo de existir 🌹',
  'Nosso amor é minha obra favorita 🎨',
  'Você me faz querer ser o melhor de mim 💪',
  'Te amo não só quando está fácil',
  'Cada detalhe seu é perfeito pra mim 🥰',
  'Porto seguro e maior aventura ao mesmo tempo',
  'A vida fez mais sentido quando te encontrei ✨',
  'Você tem a risada mais bonita do mundo 😍',
  'Te olhar é minha atividade favorita',
  'Meu hoje e todo o meu amanhã 💕',
  'Obrigado por existir e por ter entrado na minha vida',
  'Linda, incrível e minha 🌸',
  'Nosso amor tem gosto do que quero pra sempre',
  'Prova de que a vida fica mais bonita com você',
  'A parte que faltava em todas minhas histórias',
  'Com você aprendi que amor de verdade faz crescer',
  'Te escolheria todas as vezes, em todas as vidas ♾️',
  'Para sempre e mais um pouquinho... 💍💕',
];

export const SIZE_PATTERN = ['sqr', 'tall', 'sqr', 'wide', 'sqr', 'sqr', 'tall', 'wide'];

export const STORAGE_KEY_UPLOADS = 'toHer_uploads';
export const MAX_UPLOADS = 10;
export const MAX_IMAGE_SIZE = 640;
export const JPEG_QUALITY = 0.78;

const enc = (s) => encodeURIComponent(s);

/** Lista unificada: assets + uploads. Cada item: { src, caption, size? } */
export function buildGalleryList(uploads = []) {
  const base = IMAGE_FILES.map((file, i) => ({
    src: IMG_DIR + enc(file),
    caption: CAPTIONS[i % CAPTIONS.length],
    size: SIZE_PATTERN[i % SIZE_PATTERN.length],
  }));
  const user = uploads.map((u) => ({ src: u.dataUrl, caption: u.text }));
  return [...base, ...user];
}
