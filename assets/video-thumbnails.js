document.addEventListener("DOMContentLoaded", function () {

  const thumbnails = document.querySelectorAll(
    ".vimeo-thumbnail"
  );

  thumbnails.forEach(async function (img) {

    const videoUrl = img.dataset.vimeoUrl;

    try {

      const endpoint =
        "https://vimeo.com/api/oembed.json?url=" +
        encodeURIComponent(videoUrl);

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error("Vimeo thumbnail unavailable");
      }

      const data = await response.json();

      if (data.thumbnail_url) {

        img.onload = function () {
          img.style.display = "block";

          const placeholder = img.nextElementSibling;

          if (placeholder) {
            placeholder.style.display = "none";
          }
        };

        img.src = data.thumbnail_url;
      }

    } catch (error) {
      console.warn("Vimeo thumbnail could not be loaded", error);
    }

  });

});
