document.querySelectorAll("[data-pet-slider]").forEach((slider) => {
  const track = slider.querySelector(".pet-slider-track");
  const previousButton = slider.querySelector("[data-slider-previous]");
  const nextButton = slider.querySelector("[data-slider-next]");
  const slides = track ? Array.from(track.querySelectorAll(".pet-card")) : [];
  const dots = Array.from(slider.querySelectorAll("[data-slide-to]"));

  if (!track || !previousButton || !nextButton || slides.length === 0 || dots.length !== slides.length) {
    console.error("Featured pet slider requires a track, previous/next buttons, and one dot per slide.");
    return;
  }

  let activeIndex = 0;
  const slideClasses = slides.map((slide, index) => `is-slide-${index + 1}`);

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    track.classList.remove(...slideClasses);
    track.classList.add(slideClasses[activeIndex]);

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.setAttribute("aria-label", `${slideIndex + 1} of ${slides.length}`);
      slide.toggleAttribute("inert", !isActive);
    });

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.setAttribute("aria-pressed", String(isActive));

      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => showSlide(activeIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const slideIndex = Number(dot.getAttribute("data-slide-to"));

      if (Number.isInteger(slideIndex) && slideIndex >= 0 && slideIndex < slides.length) {
        showSlide(slideIndex);
      } else {
        console.error("Slider dot must reference an existing slide index.");
      }
    });
  });
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  });

  showSlide(activeIndex);
});