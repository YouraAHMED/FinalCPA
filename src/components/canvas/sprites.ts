// sprites.ts — images et sprites du jeu

export const terrainImg = new Image()
terrainImg.src = '/images/Pixel Adventure 1/Terrain/Terrain (16x16).png'

export const backgroundImg = new Image()
backgroundImg.src = '/images/Pixel Adventure 1/Background/Blue.png'

export const fruitImg = new Image()
fruitImg.src = '/images/Pixel Adventure 1/Items/Fruits/Apple.png'

export const orangeImg = new Image()
orangeImg.src = '/images/Pixel Adventure 1/Items/Fruits/Orange.png'

export const trampolineImg = new Image()
trampolineImg.src = '/images/Pixel Adventure 1/Traps/Trampoline/Jump (28x28).png'

export const startImg = new Image()
startImg.src = '/images/Pixel Adventure 1/Items/Checkpoints/Start/Start (Moving) (64x64).png'

export const spikeImg = new Image()
spikeImg.src = '/images/Pixel Adventure 1/Traps/Spiked Ball/Spiked Ball.png'

// --- Mery Sprites ---
export const merySprites: Record<string, { img: HTMLImageElement; frames: number }> = {
  idle: { img: new Image(), frames: 11 },
  run: { img: new Image(), frames: 12 },
  jump: { img: new Image(), frames: 1 },
  fall: { img: new Image(), frames: 1 },
}

merySprites.idle.img.src = '/images/Pixel Adventure 1/Main Characters/Pink Man/Idle (32x32).png'
merySprites.run.img.src = '/images/Pixel Adventure 1/Main Characters/Pink Man/Run (32x32).png'
merySprites.jump.img.src = '/images/Pixel Adventure 1/Main Characters/Pink Man/Jump (32x32).png'
merySprites.fall.img.src = '/images/Pixel Adventure 1/Main Characters/Pink Man/Fall (32x32).png'

// --- Youri Sprites ---
export const youriSprites: Record<string, { img: HTMLImageElement; frames: number }> = {
  idle: { img: new Image(), frames: 11 },
  run: { img: new Image(), frames: 12 },
  jump: { img: new Image(), frames: 1 },
  fall: { img: new Image(), frames: 1 },
}

youriSprites.idle.img.src = '/images/Pixel Adventure 1/Main Characters/Mask Dude/Idle (32x32).png'
youriSprites.run.img.src = '/images/Pixel Adventure 1/Main Characters/Mask Dude/Run (32x32).png'
youriSprites.jump.img.src = '/images/Pixel Adventure 1/Main Characters/Mask Dude/Jump (32x32).png'
youriSprites.fall.img.src = '/images/Pixel Adventure 1/Main Characters/Mask Dude/Fall (32x32).png'

// --- Trap Sprites ---
export const trapOnImg = new Image()
trapOnImg.src = '/images/Pixel Adventure 1/Traps/Fire/On (16x32).png'

export const trapOffImg = new Image()
trapOffImg.src = '/images/Pixel Adventure 1/Traps/Fire/Off.png'

export const trapHitImg = new Image()
trapHitImg.src = '/images/Pixel Adventure 1/Traps/Fire/Hit (16x32).png'

export const fireballImg = new Image();
fireballImg.src = '/images/Pixel Adventure 1/Traps/Sand Mud Ice/Sand Particle.png'; 

export const heartFullImg = new Image();
heartFullImg.src = '/images/Pixel Adventure 1/Vie/0.bmp'; 

export const heartEmptyImg = new Image();
heartEmptyImg.src = '/images/Pixel Adventure 1/Vie/2.bmp'; 


