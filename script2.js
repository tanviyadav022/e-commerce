

function toggleMenu() {
  let sidebar = document.getElementById("sidebar");

  if (sidebar.style.width === "200px") {
    sidebar.style.width = "0";
  } else {
    sidebar.style.width = "200px";
  }
}


let index = 0;
const slides = document.querySelector('.slides3');
const videos = document.querySelectorAll('video');

function playSlide(i) {
  // Stop all videos
  videos.forEach(video => {
    video.pause();
    video.currentTime = 0;
  });

  // Move slider
  slides.style.transform = `translateX(-${i * 100}%)`;

  // Play current video
  videos[i].play();

  // When video ends → next
  videos[i].onended = () => {
    index = (index + 1) % videos.length;
    playSlide(index);
  };
}

// Start first video
playSlide(index);




