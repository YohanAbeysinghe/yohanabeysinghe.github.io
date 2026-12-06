---
layout: bookshelf
title: Bookshelf
permalink: /bookshelf/
nav: false
sitemap: false
---

<div class="bookshelf">
  <div class="bookshelf-intro">
    <p class="bookshelf-kicker">A personal collection · {{ site.data.bookshelf.books.size }} books</p>
    <p class="bookshelf-lede">A shelf of ideas to return to.</p>
    <p>These are the physical textbooks and study books I own in the USA, spanning mathematics, computing, robotics, and chess.</p>
  </div>

  <nav class="bookshelf-nav" aria-label="Browse books by subject">
    <span>Browse by subject</span>
    {% for subject in site.data.bookshelf.subjects %}
      <a href="#{{ subject | slugify }}">{{ subject | escape }}</a>
    {% endfor %}
  </nav>

  {% for subject in site.data.bookshelf.subjects %}
    <section class="bookshelf-section" id="{{ subject | slugify }}" aria-labelledby="heading-{{ subject | slugify }}">
      <div class="bookshelf-section-heading">
        <h2 id="heading-{{ subject | slugify }}">{{ subject | escape }}</h2>
      </div>
      <ul class="bookshelf-grid">
        {% for book in site.data.bookshelf.books %}
          {% if book.subjects contains subject %}
            <li class="book-card">
              <div class="book-cover" aria-hidden="true">
                <span class="book-cover-mark">{{ subject | slice: 0 }}</span>
                <span class="book-cover-title">{{ book.title | escape }}</span>
                {% if book.cover_isbn %}
                  <img src="https://covers.openlibrary.org/b/isbn/{{ book.cover_isbn | escape }}-M.jpg?default=false" alt="" loading="lazy" onerror="this.hidden=true">
                {% endif %}
              </div>
              <div class="book-details">
                <h3>{{ book.title | escape }}</h3>
                <p>{{ book.authors | escape }}</p>
                <div class="book-subjects" aria-label="Subjects">
                  {% for book_subject in book.subjects %}<span>{{ book_subject | escape }}</span>{% endfor %}
                </div>
              </div>
            </li>
          {% endif %}
        {% endfor %}
      </ul>
    </section>
  {% endfor %}
  <p class="bookshelf-note">Cover images, where shown, are representative editions.</p>
</div>
