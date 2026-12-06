---
layout: page
title: CV
permalink: /cv/
description: Curriculum vitae
nav: true
nav_order: 5
---

{% assign cv_url = site.data.socials.cv_pdf | remove_first: '/' | bust_file_cache | relative_url %}

<p><a class="cv-download" href="{{ cv_url }}">Open or download CV <span class="file-type">PDF</span> <span aria-hidden="true">↗</span></a></p>

<div id="cv-viewer" class="cv-viewer" data-pdf-url="{{ cv_url }}" data-worker-url="{{ '/assets/vendor/pdfjs/pdf.worker.min.js' | relative_url }}" aria-label="Curriculum vitae preview" aria-live="polite">
  <p class="cv-status">Loading CV…</p>
</div>
<noscript><p><a href="{{ cv_url }}">Open the CV PDF</a>.</p></noscript>
<script defer src="{{ '/assets/vendor/pdfjs/pdf.min.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/cv-viewer.js' | relative_url }}"></script>

For a current overview of my work, see [Publications]({{ '/publications/' | relative_url }}) and [Experience]({{ '/experience/' | relative_url }}).

Contact: [{{ site.data.socials.email }}](mailto:{{ site.data.socials.email }}).
