// Get all the carousel items
var cards = document.querySelectorAll(".about-carousel-item");

// Get the buttons
var prevBtn = document.getElementById("about-prev-btn");
var nextBtn = document.getElementById("about-next-btn");
var pauseBtn = document.getElementById("about-pause-btn");

// Track the currently highlighted card
var activeIndex = 1;

// Store the automatic movement timer
var carouselTimer;

// Track whether automatic movement is paused
var isPaused = false;

// Update the positions of all three cards
function updateCarousel() {
  cards.forEach(function (card, index) {
    if (index === activeIndex) {
      card.setAttribute("data-position", "center");
    } else if (index === (activeIndex - 1 + cards.length) % cards.length) {
      card.setAttribute("data-position", "left");
    } else {
      card.setAttribute("data-position", "right");
    }
  });
}

// Move to the next card
function nextCard() {
  activeIndex = (activeIndex + 1) % cards.length;

  updateCarousel();
}

// Move to the previous card
function prevCard() {
  activeIndex = (activeIndex - 1 + cards.length) % cards.length;

  updateCarousel();
}

// Start automatic movement
function startCarousel() {
  clearInterval(carouselTimer);

  if (!isPaused) {
    carouselTimer = setInterval(function () {
      nextCard();
    }, 3000);
  }
}

// Next button
nextBtn.addEventListener("click", function () {
  nextCard();

  startCarousel();
});

// Previous button
prevBtn.addEventListener("click", function () {
  prevCard();

  startCarousel();
});

// Pause and resume button
pauseBtn.addEventListener("click", function () {
  isPaused = !isPaused;

  if (isPaused) {
    clearInterval(carouselTimer);

    pauseBtn.innerHTML = "&#9654; Resume";

    pauseBtn.setAttribute("aria-pressed", "true");
  } else {
    pauseBtn.innerHTML = "&#10074;&#10074; Pause";

    pauseBtn.setAttribute("aria-pressed", "false");

    startCarousel();
  }
});

// Allow users to click a card to highlight it
cards.forEach(function (card, index) {
  card.addEventListener("click", function () {
    activeIndex = index;

    updateCarousel();

    startCarousel();
  });
});

// Set the initial positions
updateCarousel();

// Start automatic movement
startCarousel();
