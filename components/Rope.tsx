import React from 'react';
import { GameStatus, Language } from '../types';

interface RopeProps {
  position: number; // -5 to +5
  status: GameStatus;
  language: Language;
}

export const Rope: React.FC<RopeProps> = ({ position, status, language }) => {
  const stepSize = 8; 
  const center = 50;
  const targetPercent = center - (position * stepSize); 

  const isBlueWin = status === 'blue_win';
  const isRedWin = status === 'red_win';
  const isPlaying = status === 'playing';

  const winZoneText = language === 'ar' ? 'منطقة الفوز' : 'WIN ZONE';
  const statusText = isPlaying 
    ? (language === 'ar' ? 'اسحب الحبل!' : 'Pull the rope!')
    : isBlueWin 
      ? (language === 'ar' ? 'الفريق الأزرق فاز!' : 'Blue Wins!')
      : (language === 'ar' ? 'الفريق الأحمر فاز!' : 'Red Wins!');

  return (
    <div className="relative w-full h-40 sm:h-48 md:h-full min-h-[160px] flex flex-col items-center justify-center overflow-hidden select-none bg-yellow-50 rounded-xl border border-yellow-100 shadow-inner">
      
      {/* Center Line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-300 border-l border-dashed border-slate-400 z-0"></div>

      {/* Goal Areas */}
      <div className="absolute left-0 top-0 bottom-0 w-[15%] bg-blue-100/30 flex items-center justify-center border-r border-blue-200">
         <span className="text-blue-200 font-black text-lg sm:text-2xl opacity-50 -rotate-90 whitespace-nowrap">{winZoneText}</span>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-[15%] bg-red-100/30 flex items-center justify-center border-l border-red-200">
         <span className="text-red-200 font-black text-lg sm:text-2xl opacity-50 rotate-90 whitespace-nowrap">{winZoneText}</span>
      </div>

      {/* Rope Container */}
      <div className="relative w-full flex items-center h-20 z-10">
        
        {/* Rope Line */}
        <div className="absolute w-full h-2 bg-amber-700 shadow-sm top-1/2 -translate-y-1/2"></div>
        
        {/* The Flag/Knot Wrapper */}
        <div 
          className="absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{ left: `${targetPercent}%` }}
        >
          {/* Center Flag */}
          <div className="-translate-x-1/2 relative flex flex-col items-center">
            <div className="w-1 h-8 bg-slate-400 absolute bottom-full"></div>
            <div className="w-8 h-8 bg-red-500 rounded-sm absolute bottom-[calc(100%+20px)] animate-wave origin-bottom-left shadow-sm"></div>
            <div className="w-4 h-4 bg-amber-900 rounded-full shadow-md relative z-10"></div>
          </div>

          {/* Blue Team Character */}
          <div className="absolute right-[40px] sm:right-[60px] top-1/2 -translate-y-1/2 -scale-x-100">
            <Character 
              color="text-blue-600" 
              state={isBlueWin ? 'win' : isRedWin ? 'lose' : 'pull'} 
            />
          </div>

          {/* Red Team Character */}
          <div className="absolute left-[40px] sm:left-[60px] top-1/2 -translate-y-1/2">
            <Character 
              color="text-red-600" 
              state={isRedWin ? 'win' : isBlueWin ? 'lose' : 'pull'} 
            />
          </div>
        </div>
      </div>

      {/* Status Text */}
      <div className={`
        absolute bottom-2 font-mono font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-500
        ${isBlueWin ? 'text-blue-600 scale-110' : isRedWin ? 'text-red-600 scale-110' : 'text-slate-400'}
      `}>
        {statusText}
      </div>
    </div>
  );
};

interface CharacterProps {
  color: string;
  state: 'pull' | 'win' | 'lose';
}

const Character: React.FC<CharacterProps> = ({ color, state }) => {
  return (
    <svg 
      width="64" 
      height="64" 
      viewBox="0 0 24 24" 
      className={`w-12 h-12 sm:w-16 sm:h-16 ${color} transition-all duration-500`}
      fill="currentColor"
    >
      {state === 'pull' && (
        <g className="origin-bottom rotate-[-15deg]">
          {/* Pulling Body */}
          <path d="M12 7 L9 16 L6 22 M12 7 L15 16 L18 22 M8 10 L16 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Straining Head */}
          <circle cx="12" cy="4" r="3" />
          {/* Helmet */}
          <path d="M9 2.5 C9 2.5 10 1 12 1 C14 1 15 2.5 15 2.5" stroke="currentColor" strokeWidth="2" fill="yellow" />
          {/* Straining Face */}
          <path d="M11 4 L13 4" stroke="black" strokeWidth="0.5" />
        </g>
      )}

      {state === 'win' && (
        <g className="origin-bottom animate-bounce">
          {/* Happy Body - Arms Up */}
          <path d="M12 7 L12 16 L10 22 M12 16 L14 22 M12 7 L8 4 M12 7 L16 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Happy Head */}
          <circle cx="12" cy="4" r="3" />
          {/* Helmet */}
          <path d="M9 2.5 C9 2.5 10 1 12 1 C14 1 15 2.5 15 2.5" stroke="currentColor" strokeWidth="2" fill="yellow" />
          {/* Smile */}
          <path d="M11 5 Q12 6 13 5" stroke="black" strokeWidth="0.5" fill="none" />
        </g>
      )}

      {state === 'lose' && (
        <g className="origin-bottom translate-y-2 rotate-[10deg] opacity-80">
          {/* Sad/Collapsed Body */}
          <path d="M12 12 L11 18 L8 22 M11 18 L14 22 M12 12 L10 15 M12 12 L14 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Head down */}
          <circle cx="12" cy="9" r="3" />
          {/* Helmet */}
          <path d="M9 7.5 C9 7.5 10 6 12 6 C14 6 15 7.5 15 7.5" stroke="currentColor" strokeWidth="2" fill="yellow" />
           {/* Frown */}
           <path d="M11 10 Q12 9 13 10" stroke="black" strokeWidth="0.5" fill="none" />
        </g>
      )}
    </svg>
  );
};
