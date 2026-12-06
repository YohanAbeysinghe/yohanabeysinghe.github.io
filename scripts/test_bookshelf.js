// Exercise the actual bookshelf controller without third-party dependencies.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function element(dataset = {}, textContent = '') {
  return {
    dataset, textContent, hidden: false, value: '', attributes: {}, events: {},
    addEventListener(type, listener) { this.events[type] = listener; },
    setAttribute(name, value) { this.attributes[name] = value; },
  };
}
const books = [
  element({ subjects: JSON.stringify(['Mathematics']) }, 'Combinatorics Béla Bollobás Mathematics'),
  element({ subjects: JSON.stringify(['AI & Machine Learning', 'Robotics & Control']) }, 'Reinforcement Learning Sutton Barto'),
  element({ subjects: JSON.stringify(['Mathematics', 'Robotics & Control']) }, 'Nonlinear Dynamics Strogatz'),
];
const sections = [
  { hidden: false, querySelector: () => books[0].hidden ? null : books[0] },
  { hidden: false, querySelector: () => books.slice(1).find((book) => !book.hidden) || null },
];
const filters = ['all', 'Mathematics', 'Robotics & Control'].map((value) => element({ libraryFilter: value }));
const search = element(), count = element(), empty = element(), controls = element();
const library = {
  querySelector(selector) {
    return { '[data-library-controls]': controls, '[data-library-search]': search,
      '[data-library-count]': count, '[data-library-empty]': empty }[selector];
  },
  querySelectorAll(selector) {
    return { '[data-library-filter]': filters, '[data-library-book]': books,
      '[data-library-section]': sections }[selector];
  },
};
vm.runInNewContext(fs.readFileSync('assets/js/bookshelf.js', 'utf8'), {
  document: { querySelector: () => library },
});
assert.equal(controls.hidden, false);
assert.equal(count.textContent, '3 books');
assert.equal(empty.hidden, true);
filters[2].events.click();
assert.deepEqual(books.map((book) => book.hidden), [true, false, false]);
assert.equal(filters[2].attributes['aria-pressed'], 'true');
assert.equal(filters[0].attributes['aria-pressed'], 'false');
assert.equal(sections[0].hidden, true);
assert.equal(count.textContent, '2 books of 3');
search.value = 'sutton'; search.events.input();
assert.deepEqual(books.map((book) => book.hidden), [true, false, true]);
assert.equal(count.textContent, '1 book of 3');
search.value = 'missing'; search.events.input();
assert.equal(empty.hidden, false);
assert.ok(sections.every((section) => section.hidden));
filters[0].events.click(); search.value = 'bela bollobas'; search.events.input();
assert.deepEqual(books.map((book) => book.hidden), [false, true, true]);
assert.equal(sections[0].hidden, false);
search.value = ''; search.events.input();
assert.equal(count.textContent, '3 books');
console.log('PASS: bookshelf search, combined subject filtering, accents, result counts, sections, and empty state');
