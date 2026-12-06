(() => {
  const library = document.querySelector('[data-library]');
  if (!library) return;

  const controls = library.querySelector('[data-library-controls]');
  const search = library.querySelector('[data-library-search]');
  const filters = [...library.querySelectorAll('[data-library-filter]')];
  const books = [...library.querySelectorAll('[data-library-book]')];
  const sections = [...library.querySelectorAll('[data-library-section]')];
  const count = library.querySelector('[data-library-count]');
  const empty = library.querySelector('[data-library-empty]');
  let subject = 'all';

  const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().trim();
  const update = () => {
    const query = normalize(search.value);
    let visible = 0;
    books.forEach((book) => {
      const subjects = JSON.parse(book.dataset.subjects);
      const matchesSubject = subject === 'all' || subjects.includes(subject);
      const matchesSearch = normalize(book.textContent).includes(query);
      book.hidden = !(matchesSubject && matchesSearch);
      if (!book.hidden) visible += 1;
    });
    sections.forEach((section) => {
      section.hidden = !section.querySelector('[data-library-book]:not([hidden])');
    });
    empty.hidden = visible !== 0;
    count.textContent = `${visible} ${visible === 1 ? 'book' : 'books'}${visible !== books.length ? ` of ${books.length}` : ''}`;
  };

  filters.forEach((button) => button.addEventListener('click', () => {
    subject = button.dataset.libraryFilter;
    filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    update();
  }));
  search.addEventListener('input', update);
  update();
  controls.hidden = false;
})();
