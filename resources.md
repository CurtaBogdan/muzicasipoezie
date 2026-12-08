---
layout: default
title: Resources
permalink: /resources/
---

<section class="video-gallery">
  <div class="container">

    <h1>Resources</h1>

    <p class="gallery-intro">
      Explore our videos, images and other resources.
    </p>

    <div class="video-grid">

<!-- VIDEOS -->

{% for video in site.videos %}

  {% if video.published and video.display_in contains "resources" %}

    {% include video-card.html video=video %}

  {% endif %}

{% endfor %}

<!-- IMAGES -->

{% for item in site.images %}

  {% if item.published and item.display_in contains "resources" %}

    {% include image-card.html item=item %}

  {% endif %}

{% endfor %}

    </div>

  </div>
</section>
