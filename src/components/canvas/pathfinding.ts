import { TileType } from './types';


const TILE_SIZE = 32;
export const toTile = (v: number) => Math.floor(v / TILE_SIZE); 
export const fromTile = (v: number) => v * TILE_SIZE;

export function isWalkableFromTileMap(tileMap: TileType[][]) {
  return (x: number, y: number): boolean => {
    if (y < 0 || y >= tileMap.length || x < 0 || x >= tileMap[0].length) return false;
    return tileMap[y][x] === 'ground' || tileMap[y][x] === 'platform';
  };
}

 function heuristic(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

export function findClosestWalkableBelow(
  x: number,
  y: number,
  isWalkable: (x: number, y: number) => boolean
): { x: number; y: number } {
  for (let dy = 0; dy < 10; dy++) {
    const ty = y + dy;
    if (isWalkable(x, ty)) return { x, y: ty };
  }
  return { x, y };
}


export function findPathAStar(
  start: { x: number; y: number },
  goal: { x: number; y: number },
  isWalkableFn: (x: number, y: number) => boolean
): { x: number; y: number }[] {
  type Node = { x: number; y: number; g: number; h: number; f: number; parent?: Node };
  const open: Node[] = [{ x: start.x, y: start.y, g: 0, h: heuristic(start, goal), f: heuristic(start, goal) }];
  const closed = new Set<string>();

  while (open.length > 0) {
    open.sort((a, b) => a.f - b.f);
    const current = open.shift()!;
    const key = `${current.x},${current.y}`;
    closed.add(key);

    if (current.x === goal.x && current.y === goal.y) {
      const path: { x: number; y: number }[] = [];
      let node: Node | undefined = current;
      while (node) {
        path.unshift({ x: node.x, y: node.y });
        node = node.parent;
      }
      return path;
    }

    for (const [dx, dy] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) {
      const nx = current.x + dx;
      const ny = current.y + dy;
      const neighborKey = `${nx},${ny}`;
      if (closed.has(neighborKey)) continue;
      if (!isWalkableFn(nx, ny)) continue;

      const g = current.g + 1;
      const h = heuristic({ x: nx, y: ny }, goal);
      const existing = open.find(n => n.x === nx && n.y === ny);

      if (!existing || g < existing.g) {
        open.push({
          x: nx,
          y: ny,
          g,
          h,
          f: g + h,
          parent: current,
        });
      }
    }
  }
  return [];
}
