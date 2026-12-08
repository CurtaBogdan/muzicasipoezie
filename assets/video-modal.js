document.addEventListener("DOMContentLoaded", function () {

  const modal = document.getElementById("video-modal");
  const player = document.getElementById("video-modal-player");
  const closeButton = document.querySelector(".video-modal-close");

  if (!modal || !player || !closeButton) return;

  let previousFocus = null;

  function getEmbedUrl(rawUrl) {
    try {
      const url = new URL(rawUrl);
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      let id = "";

      if (host === "youtube.com" || host === "m.youtube.com") {
        if (url.pathname === "/watch") {
          id = url.searchParams.get("v") || "";
        } else {
          const parts = url.pathname.split("/").filter(Boolean);
          if (["embed", "shorts", "live"].includes(parts[0])) {
            id = parts[1] || "";
          }
        }
      } else if (host === "youtu.be") {
        id = url.pathname.split("/").filter(Boolean)[0] || "";
      }

      if (id && /^[A-Za-z0-9_-]{11}$/.test(id)) {
        return "https://www.youtube-nocookie.com/embed/" +
          id + "?autoplay=1";
      }

      if (host === "vimeo.com" || host === "player.vimeo.com") {
        const parts = url.pathname.split("/").filter(Boolean);
        const videoId = parts.find(part => /^\d+$/.test(part));

        if (videoId) {
          const hash = url.searchParams.get("h") ||
            (parts[0] === "video" ? parts[2] : parts[1]);

          const embed = new URL(
            "https://player.vimeo.com/video/" + videoId
          );

          if (hash && /^[a-f0-9]+$/i.test(hash)) {
            embed.searchParams.set("h", hash);
          }

          embed.searchParams.set("autoplay", "1");
          return embed.toString();
        }
      }
    } catch (error) {
      return "";
    }

    return "";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    player.replaceChildren();
    document.body.style.overflow = "";

    if (previousFocus) previousFocus.focus();
  }

  document.querySelectorAll(".video-card-thumbnail")
    .forEach(function (link) {

      link.addEventListener("click", function (event) {
        const embedUrl = getEmbedUrl(link.dataset.videoUrl || "");

        if (!embedUrl) return;

        event.preventDefault();
        previousFocus = document.activeElement;

        const iframe = document.createElement("iframe");
        iframe.src = embedUrl;
        iframe.title = link.dataset.videoTitle || "Video player";
        iframe.allow =
          "autoplay; encrypted-media; picture-in-picture; fullscreen";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        player.replaceChildren(iframe);

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton.focus();
      });
    });

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", function (event) {
    if (!modal.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closeModal();
    }

    if (event.key === "Tab") {
      event.preventDefault();
      closeButton.focus();
    }
  });

});
