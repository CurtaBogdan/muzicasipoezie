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

          <article class="video-card">

            <a href="{{ item.url | relative_url }}"
               class="video-card-thumbnail">

              <img
                src="{{ item.image | relative_url }}"
                alt="{{ item.title | escape }}"
                loading="lazy">

            </a>

            <div class="video-card-content">

              <span class="video-card-label">IMAGE</span>

              <h2>{{ item.title | escape }}</h2>

              <p>{{ item.description | escape }}</p>

              <a href="{{ item.url | relative_url }}"
                 class="video-card-link">
                View image →
              </a>

            </div>

          </article>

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
