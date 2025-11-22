import React, { useState } from 'react';
import { GameState } from './types';
import LoginGate from './components/LoginGate';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Login);

  const handleLoginComplete = () => {
    setGameState(GameState.Playing);
  };

  return (
    <div className="font-sans text-white h-screen w-screen overflow-hidden bg-[#050510]">
      {gameState === GameState.Login && (
        <LoginGate onComplete={handleLoginComplete} />
      )}
      
      {gameState === GameState.Playing && (
        <ChatInterface />
      )}
    </div>
  );
};

export default App;