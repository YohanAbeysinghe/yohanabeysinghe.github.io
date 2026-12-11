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
  <ul class="honors-list" role="list">
    {% assign awards = category.items | sort: 'year' | reverse %}
    {% for award in awards %}
      <li>
        <div>
          <span class="honor-name">{{ award.name | escape }}</span>
          <span class="honor-details">{{ award.award | escape }} · {{ award.year }}{% if award.location %} · {{ award.location | escape }}{% endif %}</span>
        </div>
        {% if award.url %}
          <a class="honor-results" href="{{ award.url | escape }}" aria-label="Results for {{ award.name | escape }}, {{ award.year }}">Results <span aria-hidden="true">↗</span></a>
        {% endif %}
      </li>
    {% endfor %}
  </ul>
</section>
{% endfor %}
</div>
