function handleFadeIn() {
    const elements = document.querySelectorAll('.fade-in-right');
    const triggerBottom = window.innerHeight * 0.95;
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        el.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', handleFadeIn);
  window.addEventListener('load', handleFadeIn);