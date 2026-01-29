

import { TileType, State } from './types';


const TILE_WIDTH = 32;
const TILE_HEIGHT = 32;
const GRID_WIDTH = 300;
const GRID_HEIGHT = 30;

export function buildTileMap(
  ground: State['ground'],
  platforms: State['platforms'],
  spikes: State['spikes'],
  fruits: State['fruits'],
  trampolines: State['trampolines'],
  traps: State['traps'] = []
): TileType[][] {
  const map: TileType[][] = Array.from({ length: GRID_HEIGHT }, () =>
    Array.from({ length: GRID_WIDTH }, () => 'empty')
  );

  function place(x: number, y: number, width: number, height: number, type: TileType) {
    const startX = Math.floor(x / TILE_WIDTH);
    const endX = Math.floor((x + width) / TILE_WIDTH);
    const startY = Math.floor(y / TILE_HEIGHT);
    const endY = Math.floor((y + height) / TILE_HEIGHT);
    for (let j = startY; j < endY; j++) {
      for (let i = startX; i < endX; i++) {
        if (j >= 0 && j < GRID_HEIGHT && i >= 0 && i < GRID_WIDTH) {
          map[j][i] = type;
        }
      }
    }
  }

  ground.forEach(g => place(g.x, g.y, g.width, g.height, 'ground'));
  platforms.forEach(p => place(p.x, p.y, p.width, p.height, 'platform'));
  spikes.forEach(s => place(s.x, s.y, s.width, s.height, 'spike'));
  fruits.forEach(f => place(f.x, f.y, f.width, f.height, 'fruit'));
  trampolines.forEach(t => place(t.x, t.y, t.width, t.height, 'trampoline'));
  traps.forEach(t => place(t.x, t.y, t.width, t.height, 'trap'));

  return map;
}
