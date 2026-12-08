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

          <article class="video-card">

            <a href="{{ video.url | relative_url }}"
               class="video-card-thumbnail">

              <div class="video-thumbnail-placeholder">
                <span>VIDEO</span>
              </div>

              <span class="video-play-icon">▶</span>

            </a>

            <div class="video-card-content">

              <span class="video-card-label">VIDEO</span>

              <h2>{{ video.title | escape }}</h2>

              <p>{{ video.description | escape }}</p>

              <a href="{{ video.url | relative_url }}"
                 class="video-card-link">
                View video →
              </a>

            </div>

          </article>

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
