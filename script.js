/* =========================================================
   NOT A CHEF – small interactive features (plain JavaScript)
   1. Mobile menu toggle
   2. Gallery filter buttons
   3. Gallery lightbox (click a photo to enlarge it)
   4. Only one video plays at a time
   5. Enquiry form -> opens WhatsApp with the message filled in
   6. Current year in the footer
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* 1. Mobile menu toggle */
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen);
      toggle.textContent = isOpen ? "Close" : "Menu";
    });
  }

  /* 2. Gallery filter buttons */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const photos = document.querySelectorAll(".gallery button");
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      const choice = btn.dataset.filter;
      photos.forEach(function (photo) {
        const show = choice === "all" || photo.dataset.category === choice;
        photo.classList.toggle("hidden", !show);
      });
    });
  });

  /* 3. Lightbox */
  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const bigImage = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    photos.forEach(function (photo) {
      photo.addEventListener("click", function () {
        const img = photo.querySelector("img");
        bigImage.src = img.src;
        bigImage.alt = img.alt;
        lightbox.classList.add("open");
        closeBtn.focus();
      });
    });
    function closeLightbox() { lightbox.classList.remove("open"); }
    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
  }

  /* 4. Only one video plays at a time */
  const videos = document.querySelectorAll("video");
  videos.forEach(function (video) {
    video.addEventListener("play", function () {
      videos.forEach(function (other) { if (other !== video) other.pause(); });
    });
  });

  /* 5. Enquiry form -> WhatsApp
     GitHub Pages cannot store form data, so the form builds a
     ready-made WhatsApp message to Not a Chef instead. */
  const form = document.querySelector("#enquiry-form");
  if (form) {
    const preset = new URLSearchParams(window.location.search).get("type");
    if (preset) {
      const select = form.querySelector("#type");
      Array.from(select.options).forEach(function (o) { if (o.value === preset) select.value = preset; });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const type = form.type.value;
      const date = form.date.value;
      const people = form.people.value.trim();
      const message = form.message.value.trim();
      const error = form.querySelector(".error");

      if (!name || !type) {
        error.textContent = "Please add your name and choose what you'd like to enquire about.";
        return;
      }
      error.textContent = "";

      let text = "Hello Not a Chef! My name is " + name + ".\n";
      text += "I'd like to enquire about: " + type + ".\n";
      if (date) text += "Preferred date: " + date + ".\n";
      if (people) text += "Number of people / portions: " + people + ".\n";
      if (message) text += "\n" + message;

      const url = "https://wa.me/917700095161?text=" + encodeURIComponent(text);
      window.open(url, "_blank", "noopener");
    });
  }

  /* 6. Current year in the footer */
  document.querySelectorAll(".year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});
