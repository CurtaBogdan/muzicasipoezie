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

<!-- VIDEO POPUP -->
<div class="video-modal" id="video-modal"
     role="dialog"
     aria-modal="true"
     aria-label="Video player"
     aria-hidden="true">

  <div class="video-modal-content">

    <button class="video-modal-close"
            type="button"
            aria-label="Close video">
      &times;
    </button>

    <div class="video-modal-player" id="video-modal-player">
    </div>

  </div>
</div>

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
