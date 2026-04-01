//Select all the carousel-track class
const track = document.querySelector(".carousel-track");
//Select Next and Previous Button
const nextButton = document.querySelector(".carousel-btn.next");
const prevButton = document.querySelector(".carousel-btn.prev");
//Initializing the current index to track the currently displayed slide
let currentIndex = 0;
const totalSlides = track.children.length; // Total number of slides

//Function to change the carousel position
function updateCarousel() {
  //To get the width of the carousel track
  const trackWidth = track.offsetWidth;
  // To adjust the track postion to show the current slide
  track.style.transform = `translateX(-${currentIndex * trackWidth}px)`;
}

// Event Listener for Next button
nextButton.addEventListener("click", () => {
  //If the current slide is not last move to next slide
  if (currentIndex < totalSlides - 1) {
    currentIndex++;
  } else {
    //If the current slide is last move to first slide

    currentIndex = 0; // Go to  first slide
  }
  //Update Carousel postition
  updateCarousel();
});
// Event Listener for previous button
prevButton.addEventListener("click", () => {
  //If the current slide is first move to next slide

  if (currentIndex > 0) {
    currentIndex--;
  } else {
    //If the current slide is fisrt move to last slide

    currentIndex = totalSlides - 1; // Go to  last slide
  }
  //Update Carousel postition

  updateCarousel();
});
