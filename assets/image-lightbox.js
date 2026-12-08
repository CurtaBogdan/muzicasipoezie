document.addEventListener("DOMContentLoaded", function () {

  const modal = document.getElementById("image-modal");
  if (!modal) return;

  const image = document.getElementById("image-modal-img");
  const title = document.getElementById("image-modal-title");
  const description = document.getElementById("image-modal-description");
  const credits = document.getElementById("image-modal-credits");
  const closeButton = modal.querySelector(".image-modal-close");

  let previousFocus = null;

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    image.removeAttribute("src");
    document.body.style.overflow = "";

    if (previousFocus) previousFocus.focus();
  }

  document.querySelectorAll(".image-lightbox-trigger")
    .forEach(function (link) {

      link.addEventListener("click", function (event) {
        event.preventDefault();

        previousFocus = document.activeElement;

        image.src = link.dataset.imageSrc;
        image.alt = link.dataset.imageTitle || "";

        title.textContent = link.dataset.imageTitle || "";
        description.textContent =
          link.dataset.imageDescription || "";
        credits.textContent =
          link.dataset.imageCredits || "";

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
