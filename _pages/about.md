---
layout: about
title: About
permalink: /
profile: false
selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
---

<div class="about-intro" markdown="1">
<figure class="portrait-frame">
  <img class="portrait" src="{{ '/images/yohan_headshot.jpeg' | relative_url }}" alt="Portrait of Yohan Abeysinghe" width="220" height="220" fetchpriority="high">
</figure>
<div class="intro-copy" markdown="1">

<h2 class="intro-heading">About</h2>

I am a second-year Ph.D. student in Electrical and Computer Engineering at the [University of Maryland](https://ece.umd.edu/), working with [Prof. Dinesh Manocha](https://www.cs.umd.edu/people/dmanocha/) in [GAMMA Robotics](https://umd-gamma-robotics.github.io/index.html). My research lies at the intersection of **robotics, computer vision, and machine learning**. I study how robots learn from visual experience to understand and navigate complex environments, focusing on vision-language-action models and geometry-aware planning. I also work on multimodal video understanding and counterfactual reasoning, studying whether vision-language models respond to visual changes or rely on memorized information.

Previously, I was a Research Associate at [MBZUAI](https://mbzuai.ac.ae/), where I worked with [Dr. Salman Khan](https://salman-h-khan.github.io/) on air pollution forecasting. I also completed a research internship in protein structure prediction at the [University of Sydney](https://www.sydney.edu.au/). I received my B.Sc. (Hons) in Electronics and Telecommunication Engineering from the [University of Moratuwa](https://uom.lk/), graduating with First Class Honours.

I won a bronze medal at the 2017 [International Mathematical Olympiad (IMO)](https://www.imo-official.org/results/contestant/25153/) and competed in the International Physics Olympiad. I also received a bronze medal at the [Asia Pacific Mathematics Olympiad (APMO)](https://www.apmo-official.org/country_report/LKA/2017) and an honorable mention at the 2022 [International Mathematics Competition for University Students (IMC)](https://imc-math.org.uk/?act=results&by=city&onl=0&year=2022).

</div>
</div>

{% if site.data.availability.enabled %}

<aside class="availability" aria-label="Internship availability">{{ site.data.availability.text }}</aside>
{% endif %}

<section class="home-section" aria-labelledby="interests" markdown="1">
<h2 id="interests">Interests</h2>

Robot Learning & Navigation, Computer Vision, Vision-Language Models, Geometry & Optimization, Control, Mathematics, Chess & Reading

</section>

<section class="home-section" aria-labelledby="contact" markdown="1">
<h2 id="contact">Contact</h2>

<p><a href="mailto:{{ site.data.socials.email }}">{{ site.data.socials.email }}</a></p>

<nav class="profile-links" aria-label="Social profiles">
  <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}&amp;hl=en">Google Scholar</a>
  <a href="https://github.com/{{ site.data.socials.github_username }}">GitHub</a>
  <a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}/">LinkedIn</a>
</nav>
</section>
