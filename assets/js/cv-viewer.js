(function () {
  const viewer = document.getElementById('cv-viewer');
  const status = viewer.querySelector('.cv-status');
  if (!window.pdfjsLib) {
    status.textContent = 'The preview could not be loaded. Please open the PDF using the link above.';
    return;
  }

  pdfjsLib.GlobalWorkerOptions.workerSrc = viewer.dataset.workerUrl;
  pdfjsLib.getDocument(viewer.dataset.pdfUrl).promise.then(async function (pdf) {
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      const viewport = page.getViewport({ scale: 2 });
      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.setAttribute('aria-label', `CV page ${number} of ${pdf.numPages}`);
      viewer.appendChild(canvas);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise;
    }
    status.remove();
  }).catch(function () {
    status.textContent = 'The preview could not be loaded. Please open the PDF using the link above.';
  });
})();
