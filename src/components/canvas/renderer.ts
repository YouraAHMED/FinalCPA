// --- renderer.ts ---

import { State } from './types'
import {
  backgroundImg,
} from './sprites'

import {
  drawMery,
  drawEnemy,
  drawGround,
  drawPlatform,
  drawFruit,
  drawTrampoline,
  drawStart,
  drawSpike,
  drawScore,
  drawTrap,
  drawFireball,
  drawLives,
} from './draw'

let backgroundOffset = 0
let globalTick = 0

// --- Position fixe du drapeau dans le monde ---
const startCheckpoint = { x: 55, y: 500 - 64 }

// --- FOND ---
const clear = (ctx: CanvasRenderingContext2D) => {
  const { height, width } = ctx.canvas
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, width, height)

  const bgWidth = 64
  const bgHeight = 64
  backgroundOffset += 0.2

  for (let x = -bgWidth; x < width + bgWidth; x += bgWidth) {
    for (let y = -bgHeight; y < height + bgHeight; y += bgHeight) {
      ctx.drawImage(backgroundImg, (x - (backgroundOffset % bgWidth)), y, bgWidth, bgHeight)
    }
  }
}

// --- RENDER PRINCIPAL ---
export const render = (ctx: CanvasRenderingContext2D) => (state: State) => {
  clear(ctx)
  const offsetX = state.cameraX
  globalTick++

  for (const plat of state.ground) {
    drawGround(ctx, plat.x - offsetX, plat.y, plat.width, plat.height)
  }

  for (const plat of state.platforms) {
    drawPlatform(ctx, plat.x - offsetX, plat.y, plat.width, plat.height)
  }

  for (const fruit of state.fruits) {
    drawFruit(ctx, fruit.x - offsetX, fruit.y, fruit.width, fruit.height, globalTick, fruit.type)
  }

  for (const tramp of state.trampolines) {
    drawTrampoline(ctx, tramp.x - offsetX, tramp.y)
  }

  for (const spike of state.spikes) {
    drawSpike(ctx, spike.x - offsetX, spike.y)
  }

  for (const trap of state.traps) {
    drawTrap(ctx, trap.x - offsetX, trap.y, trap.width, trap.height, trap.state);
  }

  for (const ball of state.fireballs) {
    drawFireball(ctx, ball.x - offsetX, ball.y, ball.width, ball.height);
  }
  

  for (const enemy of state.enemies) {
    drawEnemy(
      ctx,
      enemy.pos.x - offsetX,
      enemy.pos.y,
      enemy.width,
      enemy.height,
      enemy.animation,
      enemy.facing,
      enemy.animationFrame
    )
  }
  
  

  drawStart(ctx, startCheckpoint.x - offsetX, startCheckpoint.y, globalTick)

  drawMery(
    ctx,
    state.mery.pos.x - offsetX,
    state.mery.pos.y,
    state.mery.width,
    state.mery.height,
    state.mery.animation,
    state.mery.facing,
    state.mery.animationFrame
  )

  drawScore(ctx, state.collectedFruits) 
  drawLives(ctx, state.mery.lives); 


  if (state.endOfGame) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    ctx.fillStyle = 'white'
    ctx.font = '48px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Game Over', ctx.canvas.width / 2, ctx.canvas.height / 2)
    ctx.font = '24px sans-serif'
  }


}



