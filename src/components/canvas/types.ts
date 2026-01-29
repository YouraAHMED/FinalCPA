export type Coord = { x: number; y: number };
export type Size = { width: number; height: number };

export type Mery = {
  pos: Coord;
  vel: Coord;
  width: number;
  height: number;
  isAlive: boolean;
  jumpsLeft: number;
  lives: number;
  bouncingFromTrampoline: boolean;
  animation: 'idle' | 'run' | 'jump' | 'fall';
  prevAnimation?: 'idle' | 'run' | 'jump' | 'fall';
  facing: 'left' | 'right';
  animationFrame: number;
  invincibilityTimer: number; 
  animationTick: number;
};

export type Enemy = {
  pos: Coord;
  vel: Coord;
  width: number;
  height: number;
  isAlive: boolean;
  animation: 'idle' | 'run' | 'jump' | 'fall';
  facing: 'left' | 'right';
  animationFrame: number;
  animationTick: number;
};

export type Spike = {
  x: number;
  y: number;
  width: number;
  height: number;
  baseY: number;
  direction: 1 | -1;
};

export type Platform = { x: number; y: number; width: number; height: number };
export type Fruit = { x: number; y: number; width: number; height: number; type: 'apple' | 'orange' };
export type Trampoline = { x: number; y: number; width: number; height: number };

export type FireTrap = {
  x: number;
  y: number;
  width: number;
  height: number;
  state: 'on' | 'off';
  timer: number;
};

export type Fireball = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  from: 'enemy';
  life: number;
  direction: 'left' | 'right' | 'up' | 'upleft' | 'upright';
};



export type TileType = 'empty' | 'ground' | 'platform' | 'spike' | 'fruit' | 'trampoline' | 'trap';

export type State = {
  size: Size;
  cameraX: number;
  mery: Mery;
  ground: Platform[];
  platforms: Platform[];
  fruits: Fruit[];
  trampolines: Trampoline[];
  collectedFruits: number;
  endOfGame: boolean;
  spikes: Spike[];
  enemies: Enemy[];
  tileMap: TileType[][];
  traps: FireTrap[];
  tick: number;
  fireballs: Fireball[];
};

export const GRAVITY = 1.5;
export const JUMP_VELOCITY = -15;
export const MOVE_SPEED = 5;
export const MAX_JUMPS = 2;
