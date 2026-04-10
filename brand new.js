
let videoSlides = document.querySelectorAll(".slide2");
let videos = document.querySelectorAll("video");
let videoIndex = 0;

// Play first video
videos[0].play();

function changeSlide() {

  videos[videoIndex].pause();
  videos[videoIndex].currentTime = 0;
  videoSlides[videoIndex].classList.remove("active");

  videoIndex = (videoIndex + 1) % videoSlides.length;

  videoSlides[videoIndex].classList.add("active");
  videos[videoIndex].play();
}

setInterval(changeSlide, 5000);




const slides = document.querySelector('.slides');
const slidesList = document.querySelectorAll('.slide');

let imageIndex = 0;

function nextSlide() {
    imageIndex++;

    if (imageIndex >= slidesList.length) {
        imageIndex = 0;
    }

    slides.style.transform = `translateX(-${imageIndex * 100}%)`;
}

setInterval(nextSlide, 2000);



