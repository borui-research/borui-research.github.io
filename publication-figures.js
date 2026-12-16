// Graphical-abstract thumbnails on the publications page.
// Each entry points to assets/publications/<name>.png. If that file is missing,
// .jpg and .webp are tried; if none exists the thumbnail is hidden, so the page
// never shows a broken image.
(function () {
  const fallbacks = ['.jpg', '.jpeg', '.webp'];
  document.querySelectorAll('.publication-figure img').forEach((img) => {
    const base = img.getAttribute('src').replace(/\.[a-z]+$/i, '');
    let next = 0;
    function onError() {
      if (next < fallbacks.length) {
        const src = base + fallbacks[next++];
        img.closest('a').setAttribute('href', src);
        img.src = src;
      } else {
        img.closest('figure').hidden = true;
      }
    }
    img.addEventListener('error', onError);
    if (img.complete && img.naturalWidth === 0) onError();
  });
})();
