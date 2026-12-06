---
layout: bookshelf
title: Bookshelf
permalink: /bookshelf/
nav: false
sitemap: false
---

{% assign studying_books = site.data.bookshelf.books | where: 'status', 'currently_studying' %}
{% assign other_books = site.data.bookshelf.books | where_exp: 'book', "book.status != 'currently_studying'" %}
<div class="library" data-library>
  <div class="library-intro">
    <p class="library-eyebrow">A personal library <span aria-hidden="true">·</span> {{ site.data.bookshelf.books.size }} books</p>
    <p class="library-lede">A shelf of ideas<br>to return to.</p>
    <p class="library-description">The physical textbooks and study books I own in the USA, from mathematics and robotics to chess.</p>
  </div>

  <div class="library-controls" data-library-controls hidden>
    <div class="library-search">
      <label for="library-search">Search the library</label>
      <div class="library-search-field">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m16 16 4.5 4.5"></path></svg>
        <input id="library-search" type="search" placeholder="Search titles or authors" autocomplete="off" data-library-search>
      </div>
    </div>
    <div class="library-filters" role="group" aria-label="Filter by subject">
      <button type="button" class="library-filter" data-library-filter="all" aria-pressed="true">All books</button>
      {% for subject in site.data.bookshelf.subjects %}
        <button type="button" class="library-filter" data-library-filter="{{ subject | escape }}" aria-pressed="false">{{ subject | escape }}</button>
      {% endfor %}
    </div>
    <p class="library-result-count" role="status" aria-live="polite" data-library-count></p>
  </div>

  {% if studying_books.size > 0 %}
    <section class="library-section" data-library-section aria-labelledby="currently-studying">
      <div class="library-section-title"><h2 id="currently-studying">Currently studying</h2><span>On the desk</span></div>
      <ul class="library-grid">
        {% for book in studying_books %}{% include bookshelf-card.liquid book=book %}{% endfor %}
      </ul>
    </section>
  {% endif %}
  {% if other_books.size > 0 %}
    <section class="library-section" data-library-section aria-labelledby="all-books">
      <div class="library-section-title"><h2 id="all-books">The collection</h2><span>Books I own</span></div>
      <ul class="library-grid">
        {% for book in other_books %}{% include bookshelf-card.liquid book=book %}{% endfor %}
      </ul>
    </section>
  {% endif %}
  <p class="library-empty" data-library-empty hidden>No books match that search and subject. Try a different search or choose another subject.</p>
  <p class="library-note">Covers show representative editions and may differ from my copies.</p>
</div>
<script src="{{ '/assets/js/bookshelf.js' | relative_url | bust_file_cache }}" defer></script>
