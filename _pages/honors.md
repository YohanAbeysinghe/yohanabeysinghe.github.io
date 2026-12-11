---
layout: page
title: Honors
permalink: /honors/
nav: true
nav_order: 3
---

<div class="compact-list-page">
{% assign categories = site.data.honors | group_by: 'category' %}
{% for category in categories %}
<section class="honors-section" aria-labelledby="{{ category.name | slugify }}">
  <h2 id="{{ category.name | slugify }}">{{ category.name }}</h2>
  <ul class="honors-list">
    {% assign awards = category.items | sort: 'year' | reverse %}
    {% for award in awards %}
      <li>
        <strong>{{ award.name | escape }}</strong> —
        {% if award.url %}<a class="honor-link" href="{{ award.url | escape }}" aria-label="{{ award.award | escape }} results for {{ award.name | escape }}, {{ award.year }}">{{ award.award | escape }}</a>{% else %}{{ award.award | escape }}{% endif %}, {{ award.year }}
      </li>
    {% endfor %}
  </ul>
</section>
{% endfor %}
</div>
