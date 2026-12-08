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

  {% if video.display_in contains "video-podcasts" %}

{% include video-card.html video=video %}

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
