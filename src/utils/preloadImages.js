const preloadedImages = new Map();

export function preloadImages(sources) {
  const uniqueSources = [...new Set(sources.filter(Boolean))];

  return Promise.all(uniqueSources.map((source) => {
    const cachedImage = preloadedImages.get(source);
    if (cachedImage) return cachedImage;

    const image = new Image();
    const loadPromise = new Promise((resolve) => {
      const finish = () => resolve(source);
      image.addEventListener('load', finish, { once: true });
      image.addEventListener('error', finish, { once: true });
    });

    preloadedImages.set(source, loadPromise);
    image.decoding = 'async';
    image.fetchPriority = 'low';
    image.src = source;

    return loadPromise;
  }));
}
