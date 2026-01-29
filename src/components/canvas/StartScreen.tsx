// screen.tsx
import React from 'react';
import { useState } from 'react';
import { playBackgroundMusic } from './audio';

type Props = { onStart: () => void };

export default function StartScreen({ onStart }: Props) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    playBackgroundMusic();
    setClicked(true);
    onStart();
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#000a',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '2rem',
        zIndex: 9999,
        flexDirection: 'column',
      }}
    >
      <p>Clique pour commencer</p>
      <button onClick={handleClick} style={{ padding: '1rem', fontSize: '1.5rem' }}>
        🎮 Commencer
      </button>
    </div>
  );
}
