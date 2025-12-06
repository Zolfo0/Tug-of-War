import React, { useState } from 'react';
import { GameState, Language } from './types';
import { TeamPanel } from './components/TeamPanel';
import { Rope } from './components/Rope';
import { generateQuestion } from './utils/mathGenerator';

const WIN_THRESHOLD = 5;

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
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
          team1Question: generateQuestion()
        };
      });
    } else {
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

  const translations = {
    en: {
      title: "TUG OF WAR : MATH",
      blueWins: "Blue Team Wins!",
      redWins: "Red Team Wins!",
      playAgain: "PLAY AGAIN",
      greatJob: "Great calculation skills!",
      footer: "Use the keypad to answer quickly and pull the rope!"
    },
    ar: {
      title: "لعبة شد الحبل : رياضيات",
      blueWins: "الفريق الأزرق فاز!",
      redWins: "الفريق الأحمر فاز!",
      playAgain: "العب مرة أخرى",
      greatJob: "مهارات حسابية رائعة!",
      footer: "استخدم لوحة المفاتيح للإجابة بسرعة واسحب الحبل!"
    }
  };

  const t = translations[language];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans overflow-x-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* Game Header */}
      <div className="bg-white shadow-sm py-3 px-4 flex justify-between items-center z-10 relative">
        <div className="w-20"></div> {/* Spacer for centering */}
        <h1 className="text-lg md:text-2xl font-black text-slate-800 uppercase tracking-widest text-center flex-1">
          {language === 'en' ? (
            <>TUG OF WAR : <span className="text-indigo-600">MATH</span></>
          ) : (
            <>لعبة شد الحبل : <span className="text-indigo-600">رياضيات</span></>
          )}
        </h1>
        <button 
          onClick={() => setLanguage(prev => prev === 'en' ? 'ar' : 'en')}
          className="w-20 px-3 py-1 text-sm font-bold bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors"
        >
          {language === 'en' ? '🇺🇸 EN' : '🇦🇪 AR'}
        </button>
      </div>

      <div className="flex-1 max-w-[1600px] mx-auto w-full p-2 sm:p-4 flex flex-col justify-center gap-4">
        
        {/* Victory Overlay */}
        {gameState.status !== 'playing' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in px-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl transform scale-110">
              <div className="text-6xl mb-4">
                {gameState.status === 'blue_win' ? '🏆' : '👑'}
              </div>
              <h2 className={`text-3xl sm:text-4xl font-black mb-2 uppercase ${gameState.status === 'blue_win' ? 'text-blue-600' : 'text-red-600'}`}>
                {gameState.status === 'blue_win' ? t.blueWins : t.redWins}
              </h2>
              <p className="text-slate-500 font-medium mb-8">{t.greatJob}</p>
              <button 
                onClick={handleReset}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95 text-lg"
              >
                {t.playAgain}
              </button>
            </div>
          </div>
        )}

        {/* Game Layout: Responsive Row/Col */}
        {/* Mobile: Column (Team 1 -> Rope -> Team 2) */}
        {/* Desktop: Row (Team 1 -> Rope -> Team 2) */}
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-4 lg:gap-8 flex-1 min-h-0">
          
          {/* Team 1 (Blue) - Left/Top */}
          <div className="w-full lg:w-1/3 max-w-md lg:max-w-none flex justify-center order-2 lg:order-1">
            <TeamPanel 
              team="blue" 
              question={gameState.team1Question}
              onAnswerSubmit={handleTeam1Submit}
              disabled={gameState.status !== 'playing'}
              language={language}
            />
          </div>

          {/* Rope Section - Center/Middle */}
          <div className="w-full lg:flex-1 h-auto min-h-[160px] lg:h-auto order-1 lg:order-2 self-stretch flex flex-col">
            <Rope 
              position={gameState.ropePosition} 
              status={gameState.status} 
              language={language}
            />
          </div>

          {/* Team 2 (Red) - Right/Bottom */}
          <div className="w-full lg:w-1/3 max-w-md lg:max-w-none flex justify-center order-3 lg:order-3">
             <TeamPanel 
              team="red" 
              question={gameState.team2Question}
              onAnswerSubmit={handleTeam2Submit}
              disabled={gameState.status !== 'playing'}
              language={language}
            />
          </div>

        </div>
      </div>
      
      <div className="text-center py-2 text-slate-400 text-xs font-medium px-4 pb-4">
        {t.footer}
      </div>
    </div>
  );
};

export default App;
