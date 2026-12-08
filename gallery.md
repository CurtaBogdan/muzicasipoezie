---
layout: default
title: Image gallery
permalink: /gallery/
---

<section class="video-gallery">
  <div class="container">

    <h1>Image gallery</h1>

    <p class="gallery-intro">
      Explore our images and visual resources.
    </p>

    <div class="video-grid">

      {% assign published_images = site.images | where: "published", true %}

      {% for item in published_images %}

{% include image-card.html item=item %}

      {% endfor %}

    </div>

  </div>
</section>
