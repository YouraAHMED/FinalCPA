// input.ts — gestion des touches clavier
import { playBackgroundMusic } from './audio';

export const keysPressed: Record<string, boolean> = {}

let _jumpKeyPreviouslyPressed = false

export function getJumpKeyPreviouslyPressed() {
  return _jumpKeyPreviouslyPressed
}

export function setJumpKeyPreviouslyPressed(value: boolean) {
  _jumpKeyPreviouslyPressed = value
}

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => {
    keysPressed[e.key] = true;
    
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'ArrowUp' || e.key === 'z') {
      playBackgroundMusic();
    }
  });

  window.addEventListener('keyup', (e) => {
    keysPressed[e.key] = false;
  });
}

