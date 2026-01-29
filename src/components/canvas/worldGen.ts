// WorldGen.ts — génération procédurale continue avec plateformes, fruits, trampolines et pièges

import { Platform, Fruit, Trampoline, Spike, State, FireTrap } from './types';

let nextPlatformX = 600;
let nextGroundX = 0;

const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min)) + min;

export const resetWorldGen = () => {
  nextPlatformX = 600;
  nextGroundX = 0;
};

export const generateWorld = (
  meryX: number,
  existingPlatforms: Platform[],
  existingFruits: Fruit[],
  existingTrampolines: Trampoline[],
  existingSpikes: Spike[],
  existingTraps: FireTrap[]
): {
  platforms: Platform[];
  fruits: Fruit[];
  trampolines: Trampoline[];
  spikes: Spike[];
  traps: FireTrap[];
} => {
  const platforms = [...existingPlatforms];
  const fruits = [...existingFruits];
  const trampolines = [...existingTrampolines];
  const spikes = [...existingSpikes];
  const traps = [...existingTraps];

  if (traps.length === 0) {
    const trapSpacing = 800;
    for (let i = 0; i < 10; i++) {
      const x = 300 + i * trapSpacing;
      traps.push({
        x,
        y: 500 - 32,
        width: 16,
        height: 32,
        state: 'off',
        timer: 0,
      });
    }
  }

  while (nextPlatformX < meryX + 800) {
    const platY = randomInt(180, 420);
    const platWidth = randomInt(60, 120);
    const plat = { x: nextPlatformX, y: platY, width: platWidth, height: 20 };
    platforms.push(plat);

    if (platY < 280) {
      trampolines.push({
        x: plat.x + plat.width / 2 - 14,
        y: 500 - 28,
        width: 28,
        height: 28,
      });
    }

    if (Math.random() < 0.6) {
      fruits.push({
        x: plat.x + platWidth / 2 - 16,
        y: platY - 32,
        width: 32,
        height: 32,
        type: Math.random() < 0.5 ? 'apple' : 'orange',
      });
    }

    if (Math.random() < 0.2) {
      spikes.push({
        x: plat.x + platWidth / 2 - 14,
        y: platY - 28,
        width: 28,
        height: 28,
        baseY: platY - 28,
        direction: Math.random() < 0.5 ? 1 : -1,
      });
    }

    nextPlatformX += randomInt(100, 200);
  }

  return { platforms, fruits, trampolines, spikes, traps };
};


export const generateGround = (
  meryX: number,
  currentGround: State['ground'],
  height: number,
  noHoles = false
): State['ground'] => {
  const segmentWidth = 100;
  const ground = [...currentGround];

  while (nextGroundX < meryX + 1000) {
    if (noHoles || Math.random() > 0.05) {
      ground.push({ x: nextGroundX, y: 500, width: segmentWidth, height: height - 500 });
    }
    nextGroundX += segmentWidth;
  }

  return ground;
};
