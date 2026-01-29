import { keysPressed, getJumpKeyPreviouslyPressed, setJumpKeyPreviouslyPressed } from './input';
import { State, GRAVITY, JUMP_VELOCITY, MOVE_SPEED, MAX_JUMPS,Fireball } from './types';
import { generateWorld, generateGround } from './worldGen';
import { buildTileMap } from './tileMap';

import { merySprites, youriSprites } from './sprites';
import {
  updateMeryPlatformCollisions,
  updateMerySpikeCollision,
  updateMeryTrampolineCollision,
  updateFruitCollection,
  updateEnemyPlatformCollisions,
  updateMeryFireballCollision,
  updateMeryTrapCollision,
} from './collide';

import { findPathAStar,
  isWalkableFromTileMap,
  findClosestWalkableBelow,
  toTile,
  fromTile,
 } from './pathfinding';

 import { playJumpSound, playGameOverSound,playFireballSound } from './audio';

export const step = (state: State): State => {
  let { mery, platforms, ground, cameraX, fruits, trampolines, collectedFruits, spikes, enemies, tileMap,traps,tick } = state;


  
  if (keysPressed['ArrowLeft'] || keysPressed['q']) {
    mery.vel.x = -MOVE_SPEED;
    mery.facing = 'left';
  } else if (keysPressed['ArrowRight'] || keysPressed['d']) {
    mery.vel.x = MOVE_SPEED;
    mery.facing = 'right';
  } else {
    mery.vel.x = 0;
  }

  const jumpPressed = keysPressed['ArrowUp'] || keysPressed['z'];

  if (jumpPressed && !getJumpKeyPreviouslyPressed() && mery.jumpsLeft > 0) {
    mery.vel.y = JUMP_VELOCITY;
    mery.jumpsLeft--;
    playJumpSound();
  }
  setJumpKeyPreviouslyPressed(jumpPressed);  

  mery.vel.y += GRAVITY;
  mery.pos.x += mery.vel.x;
  mery.pos.y += mery.vel.y;

  let onGround = false;
  for (const plat of [...ground, ...platforms]) {
    const verticalOk = Math.abs((mery.pos.y + mery.height) - plat.y) < 5;
    const horizontalOk = mery.pos.x + mery.width > plat.x && mery.pos.x < plat.x + plat.width;
    if (verticalOk && horizontalOk && mery.vel.y >= 0) {
      onGround = true;
      break;
    }
  }

  if (mery.vel.y < 0) mery.animation = 'jump';
  else if (mery.vel.y > 0 && !onGround) mery.animation = 'fall';
  else if (onGround && mery.vel.x !== 0) mery.animation = 'run';
  else mery.animation = 'idle';

  mery.animationTick++;
  if (mery.animationTick >= 5) {
    mery.animationTick = 0;
    mery.animationFrame = (mery.animationFrame + 1) % merySprites[mery.animation].frames;
  }


  // Gestion de l'invincibilité car si mery est touchée par un spike, elle doit être invincible pendant 60 frames
  //car sinon elle perd toute ses vies d'un coup 
  if (mery.invincibilityTimer > 0) {
    mery.invincibilityTimer--;
  }
  

  updateMerySpikeCollision(mery, spikes);
  updateMeryPlatformCollisions(mery, ground, platforms);
  updateMeryTrampolineCollision(mery, trampolines);
  const fruitResult = updateFruitCollection(mery, fruits);
  fruits = fruitResult.fruits;
  collectedFruits += fruitResult.collected;

  // Si Mery a collecté 5 fruits, elle regagne 1 vie (max 3)
  const MAX_LIVES = 3;
  const livesToGive = Math.floor(collectedFruits / 5);
  const livesMissing = MAX_LIVES - mery.lives;
  const bonusLives = Math.min(livesToGive, livesMissing);

  if (bonusLives > 0) {
    mery.lives += bonusLives;
    collectedFruits -= bonusLives * 5;
  }



  //gestion avec les traps
  const updatedTraps = traps.map(trap => {
    const newTimer = trap.timer + 1;
    const shouldToggle = newTimer > 60;
  
    return {
      ...trap,
      timer: shouldToggle ? 0 : newTimer,
      state: shouldToggle ? (trap.state === 'on' ? 'off' : 'on') : trap.state,
    };
  });


  if (mery.pos.y > state.size.height) {
    mery = {
      pos: { x: 100, y: 460 },
      vel: { x: 0, y: 0 },
      width: 40,
      height: 40,
      isAlive: true,
      jumpsLeft: MAX_JUMPS,
      bouncingFromTrampoline: false,
      animation: 'idle',
      prevAnimation: 'idle',
      facing: 'right',
      lives: 3,
      animationFrame: 0,
      invincibilityTimer: 0,
      animationTick: 0,
    };
    collectedFruits = 0;
  }

  cameraX = mery.pos.x - 200;

  // On génère du sol sans trous
  const previsionGenX = mery.pos.x + 1000;
  ground = generateGround(previsionGenX, ground, state.size.height, true); // true = sans trous

  const previsionX = mery.pos.x + 5000;
  const generation = generateWorld(previsionX, platforms, fruits, trampolines, spikes,traps);
  platforms = generation.platforms;
  fruits = generation.fruits;
  trampolines = generation.trampolines;
  spikes = generation.spikes;
  const existingTrapXs = new Set(traps.map(t => t.x));
  const newTraps = generation.traps.filter(t => !existingTrapXs.has(t.x));
  traps = [...traps, ...newTraps];


  tileMap = buildTileMap(ground, platforms, spikes, fruits, trampolines, traps);

  const enemySpeed = 2 + Math.min(tick / 600, 3); 
  const newFireballs: Fireball[] = [...(state.fireballs || [])];
  
  const updatedEnemies = enemies.map((enemy) => {
    if (!enemy.isAlive) return enemy;
  
    const dx = mery.pos.x - enemy.pos.x;
    const dy = mery.pos.y - enemy.pos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
  
    const closeEnough = true; 
    const canShoot = tick % (60 * 15) === 0; // toutes les 15 secondes
  
    if (closeEnough && canShoot) {
      const speed = 5;
      const magnitude = Math.sqrt(dx * dx + dy * dy);
      const vx = (dx / magnitude) * speed;
      const vy = (dy / magnitude) * speed;
  
      const estimatedLife = Math.ceil(distance / speed);
  
      const direction: Fireball['direction'] =
        Math.abs(dx) > Math.abs(dy)
          ? dx > 0 ? 'right' : 'left'
          : dy < 0
            ? dx > 0 ? 'upright' : 'upleft'
            : 'up'; // y ne peut pas être > 0 normalement
  
      newFireballs.push({
        x: enemy.pos.x + enemy.width / 2,
        y: enemy.pos.y + enemy.height / 2,
        vx,
        vy,
        width: 12,
        height: 12,
        from: 'enemy',
        direction,
        life: estimatedLife 
      });
      playFireballSound();
    }
    const enemyTile = {
      x: toTile(enemy.pos.x + enemy.width / 2),
      y: toTile(enemy.pos.y + enemy.height),
    };
    const rawMeryTile = {
      x: toTile(mery.pos.x + mery.width / 2),
      y: toTile(mery.pos.y + mery.height),
    };
    const meryTile = findClosestWalkableBelow(rawMeryTile.x, rawMeryTile.y, isWalkableFromTileMap(tileMap));
    const path = findPathAStar(enemyTile, meryTile, isWalkableFromTileMap(tileMap));
  
    if (path.length > 1) {
      const nextTile = path[1];
      const targetX = fromTile(nextTile.x);
      const targetY = fromTile(nextTile.y);
  
      const dx = targetX - enemy.pos.x;
      const dy = targetY - enemy.pos.y;
  
      enemy.vel.x = Math.sign(dx) * enemySpeed;
      enemy.facing = dx > 0 ? 'right' : 'left';
  
      const tileBelow = toTile(enemy.pos.y + enemy.height + 5);
      const hasGround = isWalkableFromTileMap(tileMap)(toTile(enemy.pos.x + enemy.width / 2), tileBelow);
      const shouldJump = dy < -20 || (!hasGround && Math.abs(dx) > 10);
  
      if (shouldJump && enemy.vel.y === 0) {
        enemy.vel.y = JUMP_VELOCITY;
      }
    } else {
      enemy.vel.x = 0;
    }
  
    enemy.vel.y += GRAVITY;
    enemy.pos.x += enemy.vel.x;
    enemy.pos.y += enemy.vel.y;
  
    updateEnemyPlatformCollisions(enemy, ground, platforms);
  
    if (enemy.vel.y < 0) enemy.animation = 'jump';
    else if (enemy.vel.y > 0) enemy.animation = 'fall';
    else if (enemy.vel.x !== 0) enemy.animation = 'run';
    else enemy.animation = 'idle';
  
    enemy.animationTick++;
    if (enemy.animationTick >= 5) {
      enemy.animationTick = 0;
      enemy.animationFrame = (enemy.animationFrame + 1) % youriSprites[enemy.animation].frames;
    }

  
    return enemy;
  });
  
// Mise à jour des positions des boules de feu et suppression quand life <= 0
const movedFireballs = newFireballs
  .map(fb => ({
    ...fb,
    x: fb.x + fb.vx,
    y: fb.y + fb.vy,
    life: fb.life - 1
  }))
  .filter(fb => fb.life > 0);

// Collision avec Mery
const updatedFireballs = updateMeryFireballCollision(mery, movedFireballs);

  


  for (const enemy of updatedEnemies) {
    const PADDING = 5;

    const collide =
      mery.pos.x + mery.width - PADDING > enemy.pos.x + PADDING &&
      mery.pos.x + PADDING < enemy.pos.x + enemy.width - PADDING &&
      mery.pos.y + mery.height - PADDING > enemy.pos.y + PADDING &&
      mery.pos.y + PADDING < enemy.pos.y + enemy.height - PADDING;

    if (collide) {
      mery.isAlive = false;
      playGameOverSound();

    }
  }

  updateMeryTrapCollision(mery, traps);


  const newTick = tick + 1;

  

  return {
    ...state,
    mery,
    cameraX,
    collectedFruits,
    platforms,
    fruits,
    trampolines,
    spikes,
    ground,
    tileMap,
    enemies: updatedEnemies,
    traps: updatedTraps,
    tick: newTick,
    fireballs: updatedFireballs,
    endOfGame: !mery.isAlive,
  };
};

export const endOfGame = (state: State): boolean => state.endOfGame;
