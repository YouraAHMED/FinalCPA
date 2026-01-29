const backgroundMusic = new Audio('/audio/background.mp3');
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

const jumpSound = new Audio('/audio/jump.wav');
const trampolineSound = new Audio('/audio/trampoline.wav');
const fireballSound = new Audio('/audio/fireball.wav');
const loseLifeSound = new Audio('/audio/lose-life.wav');
const gameOverSound = new Audio('/audio/game-over.wav');

export function playBackgroundMusic() {
  backgroundMusic.play().catch((err) => {
    console.warn('Audio play error:', err);
  });
}

export function stopBackgroundMusic() {
  backgroundMusic.pause();
  backgroundMusic.currentTime = 0;
}
export function playJumpSound() {
  jumpSound.currentTime = 0;
  jumpSound.play();
}
export function playTrampolineSound() {
  trampolineSound.currentTime = 0;
  trampolineSound.play();
}
export function playFireballSound() {
  fireballSound.currentTime = 0;
  fireballSound.play();
}
export function playLoseLifeSound() {
  loseLifeSound.currentTime = 0;
  loseLifeSound.play();
}
export function playGameOverSound() {
  gameOverSound.currentTime = 0;
  gameOverSound.play();
}

let audioInitialized = false;

export function initAudio() {
  if (audioInitialized) return;
  audioInitialized = true;

  backgroundMusic.play().catch(() => {});
}

