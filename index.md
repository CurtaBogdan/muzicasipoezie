---
layout: default
title: Home
---

<section class="hero">
  <div class="container">

    <div class="hero-label">
      {{ site.data.homepage.hero_label }}
    </div>

    <h1>{{ site.data.homepage.hero_title }}</h1>

    <p>
      {{ site.data.homepage.hero_description }}
    </p>

    <a class="hero-button"
       href="{{ '/projects/' | relative_url }}">
      {{ site.data.homepage.button_text }} →
    </a>

  </div>
</section>

<section class="homepage-content">
  <div class="container">

    <div class="content-grid">

      <article class="content-card">
        <h2>{{ site.data.homepage.card1_title }}</h2>
        <p>{{ site.data.homepage.card1_description }}</p>
      </article>

      <article class="content-card">
        <h2>{{ site.data.homepage.card2_title }}</h2>
        <p>{{ site.data.homepage.card2_description }}</p>
      </article>

    </div>

  </div>
</section>
