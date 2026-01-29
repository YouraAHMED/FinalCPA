// collide.ts — gestion des collisions de Mery

import { Mery, Enemy, Platform, Trampoline, Fruit, Spike, MAX_JUMPS, Fireball,FireTrap } from './types'

import {
  playTrampolineSound,
  playLoseLifeSound,
  playGameOverSound
} from './audio';


export function updateMeryPlatformCollisions(
  mery: Mery,
  ground: Platform[],
  platforms: Platform[]
) {
  for (const plat of [...ground, ...platforms]) {
    const collideX = mery.pos.x + mery.width > plat.x && mery.pos.x < plat.x + plat.width

    const hittingBottom =
      mery.pos.y < plat.y + plat.height &&
      mery.pos.y > plat.y &&
      collideX &&
      mery.vel.y < 0

    const landingOnTop =
      mery.pos.y + mery.height > plat.y &&
      mery.pos.y + mery.height < plat.y + plat.height &&
      mery.vel.y >= 0 &&
      collideX

    if (hittingBottom && !mery.bouncingFromTrampoline) {
      mery.pos.y = plat.y + plat.height
      mery.vel.y = 0
    }

    if (landingOnTop) {
      mery.pos.y = plat.y - mery.height
      mery.vel.y = 0
      mery.jumpsLeft = MAX_JUMPS
      mery.bouncingFromTrampoline = false
    }
  }
}

export function updateEnemyPlatformCollisions(
  enemy: Enemy,
  ground: Platform[],
  platforms: Platform[]
) {
  for (const plat of [...ground, ...platforms]) {
    const collideX = enemy.pos.x + enemy.width > plat.x && enemy.pos.x < plat.x + plat.width

    const hittingBottom =
      enemy.pos.y < plat.y + plat.height &&
      enemy.pos.y > plat.y &&
      collideX &&
      enemy.vel.y < 0

    const landingOnTop =
      enemy.pos.y + enemy.height > plat.y &&
      enemy.pos.y + enemy.height < plat.y + plat.height &&
      enemy.vel.y >= 0 &&
      collideX

    if (hittingBottom) {
      enemy.pos.y = plat.y + plat.height
      enemy.vel.y = 0
    }

    if (landingOnTop) {
      enemy.pos.y = plat.y - enemy.height
      enemy.vel.y = 0
    }
  }
}

export function updateMeryTrampolineCollision(
  mery: Mery,
  trampolines: Trampoline[]
) {
  for (const tramp of trampolines) {
    const collide =
      mery.pos.x + mery.width > tramp.x &&
      mery.pos.x < tramp.x + tramp.width &&
      mery.pos.y + mery.height > tramp.y &&
      mery.pos.y + mery.height < tramp.y + tramp.height &&
      mery.vel.y >= 0

    if (collide) {
      mery.vel.y = -25
      mery.jumpsLeft = MAX_JUMPS
      mery.bouncingFromTrampoline = true

      if (!mery.bouncingFromTrampoline) {
        playTrampolineSound()
      }
    }
  }
}

export function updateMerySpikeCollision(
  mery: Mery,
  spikes: Spike[]
) {
  if (mery.invincibilityTimer > 0) return;

  for (const spike of spikes) {
    spike.y += spike.direction * 1.5;
    if (spike.y > spike.baseY + 150 || spike.y < spike.baseY - 80) {
      spike.direction *= -1;
    }

    const PADDING = 15;

    const collide =
      mery.pos.x + mery.width > spike.x + PADDING &&
      mery.pos.x < spike.x + spike.width - PADDING &&
      mery.pos.y + mery.height > spike.y + PADDING &&
      mery.pos.y < spike.y + spike.height - PADDING;

    if (collide) {
      mery.lives--;
      playLoseLifeSound();
      mery.invincibilityTimer = 120; 
      if (mery.lives <= 0) {
        mery.isAlive = false;
        playGameOverSound();
      }
      break;
    }
  }
}



export function updateFruitCollection(
  mery: Mery,
  fruits: Fruit[]
): { fruits: Fruit[]; collected: number } {
  let collected = 0
  const remaining = fruits.filter((fruit) => {
    const collide =
      mery.pos.x + mery.width > fruit.x &&
      mery.pos.x < fruit.x + fruit.width &&
      mery.pos.y + mery.height > fruit.y &&
      mery.pos.y < fruit.y + fruit.height
    if (collide) collected++
    return !collide
  })

  return { fruits: remaining, collected } 
}


export function updateMeryTrapCollision(
  mery: Mery,
  traps: FireTrap[]
) {
  if (mery.invincibilityTimer > 0) return;

  for (const trap of traps) {
    const collide =
      mery.pos.x + mery.width > trap.x &&
      mery.pos.x < trap.x + trap.width &&
      mery.pos.y + mery.height > trap.y &&
      mery.pos.y < trap.y + trap.height;

    if (collide && trap.state === 'on') {
      mery.lives--;
      playLoseLifeSound();
      mery.invincibilityTimer = 120; 
      if (mery.lives <= 0) {
        mery.isAlive = false;
        playGameOverSound();
      }
      break;
    }
  }
}


export function updateMeryFireballCollision(
  mery: Mery,
  fireballs: Fireball[]
): Fireball[] {
  return fireballs.filter((fb) => {
    if (!mery.isAlive) return true;

    const collide =
      fb.x + fb.width > mery.pos.x &&
      fb.x < mery.pos.x + mery.width &&
      fb.y + fb.height > mery.pos.y &&
      fb.y < mery.pos.y + mery.height;

    if (collide && fb.from === 'enemy') {
      mery.lives = Math.max(0, mery.lives - 1);
      playLoseLifeSound();
      if (mery.lives === 0) {
        mery.isAlive = false;
        playGameOverSound();
      }
      return false; 
    }

    return true; 
  });
}


