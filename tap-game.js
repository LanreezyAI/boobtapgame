/* ---------------------------------------------------------
   GET IMPORTANT PAGE ELEMENTS
--------------------------------------------------------- */

// Get all image elements inside the holes
const targets = document.querySelectorAll(".target-img");

// Score display element
const scoreDisplay = document.getElementById("score");

// Timer display element
const timerDisplay = document.getElementById("timer");

// Start button
const startBtn = document.getElementById("start-btn");

// Final result message element
const finalMessage = document.getElementById("final-message");


/* ---------------------------------------------------------
   GAME VARIABLES
--------------------------------------------------------- */

// Store the player's score
let score = 0;

// Store remaining time (starts at 30 each game)
let timeLeft = 30;

// Will hold the interval that controls the countdown timer
let timerInterval;

// Will hold the timeout that controls pop-up behavior
let popupTimeout;

// A flag to prevent clicking images when the game is over
let gameActive = false;


/* ---------------------------------------------------------
   FUNCTION: START THE GAME
--------------------------------------------------------- */

function startGame() {

  // Reset score
  score = 0;
  scoreDisplay.textContent = score;

  // Reset timer
  timeLeft = 30;
  timerDisplay.textContent = timeLeft;

  // Clear final message
  finalMessage.textContent = "";

  // Mark the game as active
  gameActive = true;

  // Prevent multiple games from starting at once
  clearTimeout(popupTimeout);
  clearInterval(timerInterval);

  // Begin popping images
  popUpRandomImage();

  // Begin countdown timer
  startCountdown();
}


/* ---------------------------------------------------------
   FUNCTION: RANDOMLY POP UP ONE IMAGE AT A TIME
--------------------------------------------------------- */

function popUpRandomImage() {

  // If game is no longer active, stop popping images
  if (!gameActive) return;

  // Remove "active" class from all images (hide them)
  targets.forEach(img => img.classList.remove("active"));

  // Select a random image from the list
  const randomIndex = Math.floor(Math.random() * targets.length);
  const chosenImg = targets[randomIndex];

  // Show the selected image by adding the "active" class
  chosenImg.classList.add("active");

  // Choose a random time between 600ms–1200ms before switching
  const randomTime = Math.random() * 600 + 600;

  // Schedule next pop-up
  popupTimeout = setTimeout(popUpRandomImage, randomTime);
}


/* ---------------------------------------------------------
   FUNCTION: COUNTDOWN TIMER
--------------------------------------------------------- */

function startCountdown() {

  timerInterval = setInterval(() => {

    // Decrease time
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    // When time reaches zero, end the game
    if (timeLeft <= 0) {
      endGame();
    }

  }, 1000); // Timer updates every second
}


/* ---------------------------------------------------------
   FUNCTION: END THE GAME
--------------------------------------------------------- */

function endGame() {

  // Stop game activity
  gameActive = false;

  // Stop popups and timer
  clearTimeout(popupTimeout);
  clearInterval(timerInterval);

  // Hide all images
  targets.forEach(img => img.classList.remove("active"));

  // Display final score message
  let message = "";

  if (score === 0) {
    message = "You missed ALL of them?! 😆 Err...are you gay?";
  } else if (score <= 5) {
    message = `Nice try! You fondled only ${score}. 🎉`;
  } else if (score <= 12) {
    message = `Great job! You tapped ${score} boobies! 🔥`;
  } else {
    message = `Legend! A massive ${score} . You must think in boobies! 👑`;
  }

  finalMessage.textContent = message;
}


/* ---------------------------------------------------------
   FUNCTION: HANDLE CLICKING A TARGET IMAGE
--------------------------------------------------------- */

// Get the sound element and determine its duration
const tapSound = document.getElementById("tap-sound");
// Default fallback duration (ms) if metadata isn't available yet
let tapSoundDurationMs = 249;

// When audio metadata loads, store the duration (in ms)
if (tapSound) {
  tapSound.addEventListener("loadedmetadata", () => {
    if (tapSound.duration && isFinite(tapSound.duration)) {
      tapSoundDurationMs = Math.round(tapSound.duration * 1000);
      console.log(`tapSound duration: ${tapSoundDurationMs}ms`);
    }
  });
}

// Add a click listener to each popping image
targets.forEach(img => {
  img.addEventListener("click", () => {

    // Only allow scoring if the game is active AND image is visible
    if (gameActive && img.classList.contains("active")) {

      // Increase score
      score++;
      scoreDisplay.textContent = score;

      // Remove the active state to hide image immediately
      img.classList.remove("active");

      // Add red border effect
      img.classList.add("hit");

      // Play sound effect
      if (tapSound) {
        tapSound.currentTime = 0; // rewind so it can play rapidly
        tapSound.play();
      }

      // Remove the red border after the audio duration (or fallback)
      setTimeout(() => {
        img.classList.remove("hit");
      }, tapSoundDurationMs);
    }
  });
});


/* ---------------------------------------------------------
   CLICKING THE START BUTTON BEGINS A NEW GAME
--------------------------------------------------------- */

startBtn.addEventListener("click", startGame);
