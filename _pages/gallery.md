---
layout: default
title: Gallery
description: Photos of Yohan Abeysinghe, a robotics researcher and Ph.D. student at the University of Maryland.
permalink: /gallery/
nav: true
nav_order: 5
---

<div class="gallery-page">
  <h1 class="post-title">{{ page.title }}</h1>
  {% include gallery-grid.liquid photos=site.data.gallery loading="eager" %}
  <dialog class="gallery-viewer" aria-label="Photo viewer" aria-describedby="viewed-photo-caption">
    <form method="dialog">
      <button type="submit" autofocus><span aria-hidden="true">×</span> Close</button>
    </form>
    <button class="viewer-prev" type="button" aria-label="Previous photo"></button>
    <button class="viewer-next" type="button" aria-label="Next photo"></button>
    <p id="viewed-photo-caption" aria-live="polite" aria-atomic="true">
      <span class="viewer-position"></span> <span class="viewer-caption"></span>
    </p>
  </dialog>
</div>
<script src="{{ '/assets/js/gallery.js' | relative_url }}" defer></script>
