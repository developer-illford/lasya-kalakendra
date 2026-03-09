// Banner carousel for desktop only
(function() {
  // Only run on desktop (width > 992px)
  if (window.innerWidth <= 992) return;

  const slides = document.querySelectorAll(".slide");
  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");
  let currentIndex = 0;
  let interval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) {
        slide.classList.add("active");
      }
    });
  }

  function startAutoplay() {
    interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    }, 5000);
  }

  function stopAutoplay() {
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }

  // Only add event listeners if elements exist
  if (next && prev) {
    next.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    });

    prev.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
    });
  }

  // Start autoplay
  startAutoplay();

  // Handle window resize
  window.addEventListener('resize', function() {
    if (window.innerWidth <= 992) {
      stopAutoplay();
    } else if (!interval) {
      startAutoplay();
    }
  });
})();
