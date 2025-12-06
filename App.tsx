import React, { useState, useEffect } from 'react';
import { GameState } from './types';
import { TeamPanel } from './components/TeamPanel';
import { Rope } from './components/Rope';
import { generateQuestion } from './utils/mathGenerator';

const WIN_THRESHOLD = 5;

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    ropePosition: 0,
    status: 'playing',
    team1Question: generateQuestion(),
    team2Question: generateQuestion()
  });

  const handleReset = () => {
    setGameState({
      ropePosition: 0,
      status: 'playing',
      team1Question: generateQuestion(),
      team2Question: generateQuestion()
    });
  };

  const handleTeam1Submit = (isCorrect: boolean) => {
    if (gameState.status !== 'playing') return;

    if (isCorrect) {
      setGameState(prev => {
        const newPos = prev.ropePosition + 1;
        const isWin = newPos >= WIN_THRESHOLD;
        return {
          ...prev,
          ropePosition: newPos,
          status: isWin ? 'blue_win' : 'playing',
          team1Question: generateQuestion() // New question only on correct? Requirements say "Generate new question" generally, but logically only on correct or if we want to cycle. Let's cycle on both to keep game moving.
        };
      });
    } else {
      // Wrong answer: Just new question, no movement
       setGameState(prev => ({
        ...prev,
        team1Question: generateQuestion()
      }));
    }
  };

  const handleTeam2Submit = (isCorrect: boolean) => {
    if (gameState.status !== 'playing') return;

    if (isCorrect) {
      setGameState(prev => {
        const newPos = prev.ropePosition - 1;
        const isWin = newPos <= -WIN_THRESHOLD;
        return {
          ...prev,
          ropePosition: newPos,
          status: isWin ? 'red_win' : 'playing',
          team2Question: generateQuestion()
        };
      });
    } else {
       setGameState(prev => ({
        ...prev,
        team2Question: generateQuestion()
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      
      {/* Game Header */}
      <div className="bg-white shadow-sm py-4 text-center z-10 relative">
        <h1 className="text-xl md:text-2xl font-black text-slate-800 uppercase tracking-widest">
          АРКАН ТАРТЫШ : <span className="text-indigo-600">МАТЕМАТИКА</span>
        </h1>
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full p-4 flex flex-col justify-center gap-6">
        
        {/* Victory Overlay */}
        {gameState.status !== 'playing' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in px-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl transform scale-110">
              <div className="text-6xl mb-4">
                {gameState.status === 'blue_win' ? '🏆' : '👑'}
              </div>
              <h2 className={`text-4xl font-black mb-2 uppercase ${gameState.status === 'blue_win' ? 'text-blue-600' : 'text-red-600'}`}>
                {gameState.status === 'blue_win' ? 'Blue Team Wins!' : 'Red Team Wins!'}
              </h2>
              <p className="text-slate-500 font-medium mb-8">Great calculation skills!</p>
              <button 
                onClick={handleReset}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95 text-lg"
              >
                PLAY AGAIN
              </button>
            </div>
          </div>
        )}

        {/* The Tug of War Area */}
        <div className="w-full mb-4">
          <Rope position={gameState.ropePosition} status={gameState.status} />
        </div>

        {/* Team Panels Container */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start justify-center">
          
          {/* Team 1 (Blue) */}
          <div className="w-full md:w-1/2 flex justify-center">
            <TeamPanel 
              team="blue" 
              question={gameState.team1Question}
              onAnswerSubmit={handleTeam1Submit}
              disabled={gameState.status !== 'playing'}
            />
          </div>

          {/* VS Badge (Desktop only) */}
          <div className="hidden md:flex items-center justify-center h-full pt-20">
            <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-black text-slate-400">VS</div>
          </div>

          {/* Team 2 (Red) */}
          <div className="w-full md:w-1/2 flex justify-center">
             <TeamPanel 
              team="red" 
              question={gameState.team2Question}
              onAnswerSubmit={handleTeam2Submit}
              disabled={gameState.status !== 'playing'}
            />
          </div>

        </div>
      </div>
      
      <div className="text-center py-4 text-slate-400 text-xs font-medium">
        Use the keypad to answer quickly and pull the rope!
      </div>
    </div>
  );
};

export default App;
