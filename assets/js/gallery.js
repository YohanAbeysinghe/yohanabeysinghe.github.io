(() => {
  const gallery = document.querySelector('.gallery-page');
  if (!gallery) return;

  const viewer = gallery.querySelector('.gallery-viewer');
  if (typeof viewer?.showModal !== 'function') return;
  const photoLinks = [...gallery.querySelectorAll('.photo-gallery-item a')];
  const caption = viewer.querySelector('.viewer-caption');
  const position = viewer.querySelector('.viewer-position');
  const fullPhoto = document.createElement('img');
  viewer.querySelector('p').before(fullPhoto);
  let current = 0;
  let opener;

  function showPhoto(index) {
    current = (index + photoLinks.length) % photoLinks.length;
    const link = photoLinks[current];
    fullPhoto.alt = link.querySelector('img').alt;
    fullPhoto.src = link.href;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
    position.textContent = (current + 1) + ' of ' + photoLinks.length;
  }

  gallery.addEventListener('click', event => {
    const link = event.target.closest('.photo-gallery-item a');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    showPhoto(photoLinks.indexOf(link));
    viewer.showModal();
  });

  viewer.querySelector('.viewer-prev').addEventListener('click', () => showPhoto(current - 1));
  viewer.querySelector('.viewer-next').addEventListener('click', () => showPhoto(current + 1));
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    opener?.focus({ preventScroll: true });
  });
})();
