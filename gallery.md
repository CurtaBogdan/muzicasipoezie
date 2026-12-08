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

        <article class="video-card">
        
<a href="{{ item.url | relative_url }}"
   class="video-card-thumbnail image-lightbox-trigger"
   data-image-src="{{ item.image | relative_url }}"
   data-image-title="{{ item.title | escape }}"
   data-image-description="{{ item.description | escape }}"
   data-image-credits="{{ item.credits | escape }}"
   aria-label="Enlarge {{ item.title | escape }}">

            <img
              src="{{ item.image | relative_url }}"
              alt="{{ item.title | escape }}"
              loading="lazy">

          </a>

          <div class="video-card-content">

            <span class="video-card-label">
              IMAGE
            </span>

            <h2>{{ item.title }}</h2>

            <p>{{ item.description }}</p>

            <a href="{{ item.url | relative_url }}"
               class="video-card-link">
              View image →
            </a>

          </div>

        </article>

      {% endfor %}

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

    </div>

  </div>
</section>
