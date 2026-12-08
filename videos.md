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

<article class="video-card">

  {% assign video_url = video.video_url | default: "" %}
  {% assign video_id = "" %}

  {% if video_url contains "youtube.com/watch" %}
    {% assign video_id = video_url | split: "v=" | last | split: "&" | first %}
  {% elsif video_url contains "youtu.be/" %}
    {% assign video_id = video_url | split: "youtu.be/" | last | split: "?" | first %}
  {% elsif video_url contains "youtube.com/embed/" %}
    {% assign video_id = video_url | split: "embed/" | last | split: "?" | first %}
  {% endif %}

<a href="{{ video.url | relative_url }}"
   class="video-card-thumbnail"
   data-video-url="{{ video.video_url | escape }}"
   data-video-title="{{ video.title | escape }}"
   aria-label="Play {{ video.title | escape }}">

    {% if video_id != "" %}

      <img
        src="https://i.ytimg.com/vi/{{ video_id }}/hqdefault.jpg"
        alt="{{ video.title | escape }}"
        loading="lazy">

{% elsif video_url contains "vimeo.com/" %}

  <img
    class="vimeo-thumbnail"
    data-vimeo-url="{{ video_url | escape }}"
    alt="{{ video.title | escape }}"
    loading="eager"
    style="display:none;">

  <div class="video-thumbnail-placeholder">
    <span>VIMEO VIDEO</span>
  </div>
  
    {% else %}

      <div class="video-thumbnail-placeholder">
        <span>VIDEO</span>
      </div>

    {% endif %}

    <span class="video-play-icon" aria-hidden="true">▶</span>

  </a>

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
