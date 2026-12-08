---
layout: default
title: Videos
permalink: /videos/
---

<section class="video-gallery">
  <div class="container">

    <h1>Videos</h1>

    <p class="gallery-intro">
      Explore our videos, interviews and recordings.
    </p>

    <div class="video-grid">

      {% assign published_videos = site.videos | where: "published", true %}

      {% for video in published_videos %}

        <article class="video-card">

          <div class="video-card-content">

            <span class="video-card-label">
              VIDEO
            </span>

            <h2>{{ video.title }}</h2>

            <p>{{ video.description }}</p>

            <a href="{{ video.url | relative_url }}"
               class="video-card-link">
              View video →
            </a>

          </div>

        </article>

      {% endfor %}

    </div>

  </div>
</section>
