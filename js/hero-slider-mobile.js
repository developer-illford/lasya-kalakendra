// Hero slider carousel: below 993px (autoplay, swipe, infinite loop), desktop handled by banner-carousel.js
(function() {
  var slider = document.querySelector('.hero-slider');
  if (!slider) return;

  var isMobile = function() {
    return window.innerWidth <= 992;
  };

  var nav = document.querySelector('.slider-nav-arrows');
  var slides, track, current, startX, isDragging, slideCount, transitioning, interval;

  function setupMobile() {
    // Remove any previous track
    if (track && track.parentNode) {
      while (track.firstChild) slider.appendChild(track.firstChild);
      track.parentNode.removeChild(track);
    }
    // Remove clones if any
    Array.from(slider.querySelectorAll('.clone')).forEach(function(clone) { clone.remove(); });
    slides = Array.from(slider.querySelectorAll('.slide'));
    current = 1;
    startX = 0;
    isDragging = false;
    slideCount = slides.length;
    transitioning = false;
    // Clone first and last slides for seamless looping
    var firstClone = slides[0].cloneNode(true);
    var lastClone = slides[slideCount - 1].cloneNode(true);
    firstClone.classList.add('clone');
    lastClone.classList.add('clone');
    slider.appendChild(firstClone);
    slider.insertBefore(lastClone, slides[0]);
    slides = Array.from(slider.querySelectorAll('.slide'));
    slideCount = slides.length;
    // Set up slider container for transform
    slider.style.overflow = 'hidden';
    slider.style.position = 'relative';
    // Wrap all slides in a track div for transform
    track = document.createElement('div');
    track.className = 'hero-slider-track';
    track.style.display = 'flex';
    track.style.width = slideCount * 100 + '%';
    track.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    track.style.willChange = 'transform';
    track.style.height = '100%';
    while (slider.firstChild) {
      track.appendChild(slider.firstChild);
    }
    slider.appendChild(track);
    // Set slide styles
    Array.from(track.children).forEach(function(slide) {
      slide.style.width = (100 / slideCount) + '%';
      slide.style.flexShrink = '0';
      slide.style.position = 'relative';
      slide.style.opacity = 1;
      slide.style.transform = 'none';
      slide.style.zIndex = 1;
    });
    // Hide nav arrows
    if (nav) nav.style.display = 'none';
    // Touch events for swipe
    slider.ontouchstart = function(e) {
      if (transitioning) return;
      isDragging = true;
      startX = e.touches[0].clientX;
    };
    slider.ontouchmove = function(e) {
      if (!isDragging || transitioning) return;
      var diff = e.touches[0].clientX - startX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          prevSlide();
        } else {
          nextSlide();
        }
        isDragging = false;
      }
    };
    slider.ontouchend = function() { isDragging = false; };
    // Autoplay
    startAutoplay();
    // Remove previous transitionend listeners
    track.ontransitionend = null;
    // Transition end for seamless looping
    track.addEventListener('transitionend', handleTransitionEnd);
    // Go to first real slide
    goToSlide(1, false);
  }

  function goToSlide(idx, animate) {
    if (!track) return;
    if (animate) {
      track.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    } else {
      track.style.transition = 'none';
    }
    track.style.transform = 'translateX(' + (-idx * (100 / slideCount)) + '%)';
    current = idx;
  }

  function handleTransitionEnd() {
    if (!track) return;
    if (current === slideCount - 1) {
      goToSlide(1, false);
    } else if (current === 0) {
      goToSlide(slideCount - 2, false);
    }
    transitioning = false;
  }

  function nextSlide() {
    if (transitioning) return;
    transitioning = true;
    goToSlide(current + 1, true);
  }
  function prevSlide() {
    if (transitioning) return;
    transitioning = true;
    goToSlide(current - 1, true);
  }
  function startAutoplay() {
    stopAutoplay();
    interval = setInterval(nextSlide, 3000);
  }
  function stopAutoplay() {
    if (interval) clearInterval(interval);
    interval = null;
  }

  // Responsive setup
  function setup() {
    stopAutoplay();
    if (isMobile()) {
      setupMobile();
    } else {
      // On desktop, do nothing. Let banner-carousel.js handle the slider and buttons.
    }
  }
  setup();
  window.addEventListener('resize', function() {
    setup();
  });
})(); 

document.addEventListener("DOMContentLoaded", function(){

  document.querySelectorAll(".video-slide video").forEach(function(v){
    v.pause();
  });

  var firstVideo = document.querySelector(".video-slide video");
  if(firstVideo){
    firstVideo.play();
  }

});