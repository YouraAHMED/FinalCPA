import { useRef, useEffect, useState } from 'react';
import { step, endOfGame } from './state';
import { State, MAX_JUMPS } from './types';
import { render } from './renderer';
import { generateWorld } from './worldGen';
import { buildTileMap } from './tileMap';
import { playBackgroundMusic, stopBackgroundMusic, initAudio } from './audio';
import StartScreen from './StartScreen';
import Loader from '../loader';

const generateGround = (height: number, meryX: number): State['ground'] => {
  const segmentWidth = 100;
  const ground: State['ground'] = [];

  for (let x = 0; x < meryX + 800; x += segmentWidth) {
    if (Math.random() < 0.05) continue;
    ground.push({ x, y: 500, width: segmentWidth, height: height - 500 });
  }

  return ground;
};

const Canvas = ({ height, width }: { height: number; width: number }) => {
  const [started, setStarted] = useState(false); // Indique si le jeu a commencé
  const [gameOver, setGameOver] = useState(false); // Indique si le jeu est terminé

  const initialGround = generateGround(height, 0);
  const { platforms, fruits, trampolines, spikes, traps } = generateWorld(0, [], [], [], [], []);
  const tileMap = buildTileMap(initialGround, platforms, spikes, fruits, trampolines, traps);

  const initialState: State = {
    size: { height, width },
    cameraX: 0,
    mery: {
      pos: { x: 100, y: 460 },
      vel: { x: 0, y: 0 },
      width: 40,
      height: 40,
      isAlive: true,
      jumpsLeft: MAX_JUMPS,
      bouncingFromTrampoline: false,
      animation: 'idle', 
      facing: 'right',
      animationFrame: 0,
      invincibilityTimer: 0,
      animationTick: 0,
      lives: 3,
    },
    ground: initialGround,
    platforms,
    trampolines,
    spikes,
    tileMap,
    traps,
    fruits,
    collectedFruits: 0,
    tick: 0,
    fireballs: [],
    endOfGame: false,
    enemies: [
      {
        pos: { x: 400, y: 460 },
        vel: { x: 0, y: 0 },
        width: 40,
        height: 40,
        isAlive: true,
        animation: 'idle',
        facing: 'left',
        animationFrame: 0,
        animationTick: 0,
      },
    ],
  };

  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef<State>(initialState);

  // Animation loop
  const iterate = (ctx: CanvasRenderingContext2D) => {
    state.current = step(state.current);
    state.current.endOfGame = endOfGame(state.current);
    render(ctx)(state.current);

    if (state.current.endOfGame) {
      setGameOver(true); // Afficher Game Over quand la partie est terminée
      stopBackgroundMusic(); // Arrêter la musique quand le jeu est terminé
    }

    if (!state.current.endOfGame) requestAnimationFrame(() => iterate(ctx)); // Relancer le cycle d'animation
  };

  // Initialisation de l'audio
  useEffect(() => {
    const unlockAudio = () => {
      initAudio();
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };

    window.addEventListener('click', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
  }, []);

  useEffect(() => {
    if (started && ref.current) {
      const ctx = ref.current.getContext('2d');
      if (ctx) {
        requestAnimationFrame(() => iterate(ctx)); // Commencer la boucle de rendu
      }
    }
  }, [started]);

  return (
    <>
      {!started && !gameOver && (
        <StartScreen
          onStart={() => {
            playBackgroundMusic(); // Lancer la musique quand le jeu commence
            setStarted(true); // Démarrer le jeu
          }}
        />
      )}

      
      {!started && <Loader />}
      <canvas
        ref={ref}
        width={width}
        height={height}
        style={{ display: started ? 'block' : 'none' }}
      ></canvas>
    </>
  );
};

export default Canvas;
