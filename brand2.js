
let slideIndex = 0;
const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;

function autoSlide() {
  slideIndex++;

  if (slideIndex >= totalSlides) {
    slideIndex = 0;
  }

  slides.style.transform = `translateX(-${slideIndex * 100}%)`;
}
setInterval(autoSlide, 1000);