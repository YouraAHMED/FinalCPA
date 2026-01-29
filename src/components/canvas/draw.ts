// draw.ts — fonctions de dessin pour Mery, terrain, objets...

import {
  merySprites,
  youriSprites,
  terrainImg,
  fruitImg,
  orangeImg,
  trampolineImg,
  startImg,
  spikeImg,
  trapOnImg,
  trapOffImg,
  trapHitImg,
  fireballImg,
  heartFullImg,
  heartEmptyImg,
} from './sprites'


// --- MERY ---
export const drawMery = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  animation: string,
  facing: 'left' | 'right',
  frame: number
) => {
  const sprite = merySprites[animation] || merySprites.idle
  const frameWidth = 32
  const frameHeight = 32
  const sx = frame * frameWidth
  const sy = 0

  ctx.save()
  if (facing === 'left') {
    ctx.translate(x + width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(sprite.img, sx, sy, frameWidth, frameHeight, 0, y, width, height)
  } else {
    ctx.drawImage(sprite.img, sx, sy, frameWidth, frameHeight, x, y, width, height)
  }
  ctx.restore()
}

// --- YOURY ---
export const drawEnemy = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  animation: string,
  facing: 'left' | 'right',
  frame: number
) => {
  const sprite = youriSprites[animation] || youriSprites.idle
  const frameWidth = 32
  const frameHeight = 32
  const sx = frame * frameWidth
  const sy = 0

  ctx.save()
  if (facing === 'left') {
    ctx.translate(x + width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(sprite.img, sx, sy, frameWidth, frameHeight, 0, y, width, height)
  } else {
    ctx.drawImage(sprite.img, sx, sy, frameWidth, frameHeight, x, y, width, height)
  }
  ctx.restore()
}

// --- SOL / PLATEFORMES ---
const drawTileFromSpritesheet = (
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) => {
  ctx.drawImage(terrainImg, sx, sy, sw, sh, dx, dy, dw, dh)
}

export const drawPlatform = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) => {
  drawTileFromSpritesheet(ctx, 150, 25, 16, 16, x, y, width, height)
}

export const drawGround = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) => {
  drawTileFromSpritesheet(ctx, 100, 0, 32, 32, x, y, width, height)
}

// --- FRUITS ---
export const drawFruit = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  tick: number,
  type: 'apple' | 'orange'
) => {
  const frame = Math.floor(tick / 10) % 17
  const sx = frame * 32
  const img = type === 'orange' ? orangeImg : fruitImg
  ctx.drawImage(img, sx, 0, 32, 32, x, y, width, height)
}

// --- TRAMPOLINE ---
export const drawTrampoline = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  ctx.drawImage(trampolineImg, x, y, 28, 28)
}

// --- CHECKPOINT ---
export const drawStart = (ctx: CanvasRenderingContext2D, x: number, y: number, tick: number) => {
  const frame = Math.floor(tick / 8) % 18
  const sx = frame * 64
  ctx.drawImage(startImg, sx, 0, 64, 64, x, y, 64, 64)
}

// --- SPIKE ---
export const drawSpike = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  ctx.drawImage(spikeImg, x, y, 28, 28)
}

// --- SCORE ---
export const drawScore = (ctx: CanvasRenderingContext2D, score: number) => {
  ctx.font = '24px sans-serif'
  ctx.fillStyle = 'black'
  ctx.fillText(`Fruits: ${score}`, 20, 30)
}

// --- TRAP (New Obstacle) ---
export const drawTrap = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  state: 'on' | 'off' | 'hit'
) => {
  let img;
  if (state === 'on') img = trapOnImg;
  else if (state === 'off') img = trapOffImg;
  else img = trapHitImg;

  ctx.drawImage(img, x, y, width, height);
};


export const drawFireball = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number
) => {
  ctx.drawImage(fireballImg, x, y, width, height);
};

export const drawLives = (
  ctx: CanvasRenderingContext2D,
  lives: number,
  maxLives = 3
) => {
  for (let i = 0; i < maxLives; i++) {
    const img = i < lives ? heartFullImg : heartEmptyImg;
    ctx.drawImage(img, 20 + i * 40, 40, 32, 32);
  }
};





