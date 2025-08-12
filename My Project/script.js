// Select DOM elements
const gameBoard = document.getElementById("game-board");
const restartBtn = document.getElementById("restart-btn");
const congratsMessage = document.getElementById("congrats-message");
const moveCountDisplay = document.getElementById("move-count");
const musicToggleBtn = document.getElementById("music-toggle");

// List of image file names
const images = [
  "img1.png", "img2.png", "img3.png", "img4.png",
  "img5.png", "img6.png", "img7.png", "img8.png"
];

// Audio files
const bgMusic = new Audio("sounds/background.mp3");
bgMusic.loop = true;
const clickSound = new Audio("sounds/click.wav");
const successSound = new Audio("sounds/success.wav");
const failSound = new Audio("sounds/fail.mp3");
const congratsSound = new Audio('sounds/congrats.mp3');


let cardImages = [...images, ...images];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;
let moves = 0;
let musicPlaying = false;

// Shuffle array
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Create a single card
function createCard(imageName) {
  const card = document.createElement("div");
  card.classList.add("memory-card");

  const cardInner = document.createElement("div");
  cardInner.classList.add("card-inner");

  const front = document.createElement("div");
  front.classList.add("card-front");
  const frontImage = document.createElement("img");
  frontImage.src = `images/${imageName}`;
  front.appendChild(frontImage);

  const back = document.createElement("div");
  back.classList.add("card-back");
  back.textContent = "?";

  cardInner.appendChild(front);
  cardInner.appendChild(back);
  card.appendChild(cardInner);

  card.dataset.image = imageName;

  card.addEventListener("click", () => handleCardClick(card));

  return card;
}

// Handle card click logic
function handleCardClick(card) {
  if (lockBoard || card.classList.contains("flip") || card === firstCard) return;

  card.classList.add("flip");
  clickSound.currentTime = 0;
  playSFX(clickSound);


  if (!firstCard) {
    firstCard = card;
  } else {
    secondCard = card;
    lockBoard = true;
    moves++;
    updateMoveCount();

    const isMatch = firstCard.dataset.image === secondCard.dataset.image;

    if (isMatch) {
      successSound.currentTime = 0;
      playSFX(successSound);

      matchedPairs++;
      resetCards();
      if (matchedPairs === images.length) showCongratulations();
    } else {
      failSound.currentTime = 0;
      playSFX(failSound);

      setTimeout(() => {
        firstCard.classList.remove("flip");
        secondCard.classList.remove("flip");
        resetCards();
      }, 1000);
    }
  }
}

function updateMoveCount() {
  moveCountDisplay.textContent = moves;
}

function resetCards() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function showCongratulations() {
  congratsSound.play();
  congratsMessage.classList.add("show");
  congratsSound.currentTime = 0;
  

  // Show message with animation
  congratsMessage.classList.add("show");

  // Hide after 5 seconds
  setTimeout(() => {
    congratsMessage.classList.remove("show");
  }, 5000);
}

function restartGame() {
  matchedPairs = 0;
  moves = 0;
  updateMoveCount();
  congratsMessage.classList.remove("show");
  
  gameBoard.innerHTML = "";
  setupBoard();
}

// Music toggle
musicToggleBtn.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicToggleBtn.textContent = "Play Music";
  } else {
    bgMusic.play();
    musicToggleBtn.textContent = "Pause Music";
  }
  musicPlaying = !musicPlaying;
});

// Sound effect files


let sfxMuted = false; // Tracks if sound effects are muted

// Play sound function
function playSFX(audio) {
    if (!sfxMuted) {
        audio.currentTime = 0; // rewind to start
        audio.play();
    }
}

// Mute/unmute button logic
document.getElementById("mute-sfx-btn").addEventListener("click", () => {
    sfxMuted = !sfxMuted;

    document.getElementById("mute-sfx-btn").textContent = 
        sfxMuted ? "🔇 SFX Off" : "🔊 SFX On";
});



// Setup the game board
function setupBoard() {
  const shuffled = shuffle(cardImages.slice());
  shuffled.forEach(image => {
    const card = createCard(image);
    gameBoard.appendChild(card);
  });
}



// Initial setup
setupBoard();
restartBtn.addEventListener("click", restartGame);

