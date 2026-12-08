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

<!-- IMAGE LIGHTBOX -->
<div class="image-modal" id="image-modal"
     role="dialog"
     aria-modal="true"
     aria-label="Image viewer"
     aria-hidden="true">

  <div class="image-modal-content">

    <button class="image-modal-close"
            type="button"
            aria-label="Close image">
      &times;
    </button>

    <figure>
      <img id="image-modal-img" src="" alt="">

      <figcaption>
        <h2 id="image-modal-title"></h2>
        <p id="image-modal-description"></p>
        <p id="image-modal-credits"></p>
      </figcaption>
    </figure>

  </div>
</div>
