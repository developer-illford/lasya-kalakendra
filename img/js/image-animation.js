function changeImage(element) {
    document.getElementById("mainDisplay").src = element.src;
  }
   function scrollCarousel(direction) {
    const container = document.getElementById("thumbCarousel");
    const scrollAmount = 100;
    container.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth"
    });
  }