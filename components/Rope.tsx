import React from 'react';
import { GameStatus } from '../types';

interface RopeProps {
  position: number; // -5 to +5
  status: GameStatus;
}

export const Rope: React.FC<RopeProps> = ({ position, status }) => {
  // Map -5..+5 to percentage.
  // -5 (Red Win) -> 90% (Right side is winner for Red)
  // +5 (Blue Win) -> 10% (Left side is winner for Blue)
  // 0 -> 50%
  // Step size = 40% / 5 = 8% per step?
  // Let's adhere to the previous logic: Left is Blue (+), Right is Red (-).
  // Wait, typically Blue is Team 1 (Left), Red is Team 2 (Right).
  // Pulling towards your side means pulling the knot closer to you.
  // If Blue pulls, knot moves Left (0%). If Red pulls, knot moves Right (100%).
  // Let's define:
  // 0 = Center (50%)
  // +5 = Full Blue Win (Left edge, e.g., 10%)
  // -5 = Full Red Win (Right edge, e.g., 90%)
  
  const stepSize = 8; // percent per step
  const center = 50;
  const targetPercent = center - (position * stepSize); 
  // e.g. Pos +1 => 50 - 8 = 42% (Left)
  // e.g. Pos -1 => 50 - (-8) = 58% (Right)

  return (
    <div className="relative w-full h-48 md:h-64 flex flex-col items-center justify-center overflow-visible select-none bg-yellow-50 rounded-xl border border-yellow-100">
      
      {/* Center Line (Win Marker) */}
      <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-300 border-l border-dashed border-slate-400 z-0"></div>

      {/* Goal Areas */}
      <div className="absolute left-0 top-0 bottom-0 w-[10%] bg-blue-100/30 flex items-center justify-center border-r border-blue-200">
         <span className="text-blue-200 font-black text-4xl opacity-50 -rotate-90 whitespace-nowrap">WIN ZONE</span>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-[10%] bg-red-100/30 flex items-center justify-center border-l border-red-200">
         <span className="text-red-200 font-black text-4xl opacity-50 rotate-90 whitespace-nowrap">WIN ZONE</span>
      </div>

      {/* Rope Container */}
      <div className="relative w-full flex items-center h-12 z-10">
        
        {/* The Rope Line */}
        <div className="absolute w-full h-2 bg-amber-700 shadow-sm top-1/2 -translate-y-1/2"></div>
        
        {/* The Flag/Knot Wrapper - Animates left/right */}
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

          {/* Blue Team Character (Pulling Left) */}
          <div className="absolute right-[60px] top-1/2 -translate-y-1/2 -scale-x-100">
            <PullingCharacter color="text-blue-600" isPulling={position > 0} />
          </div>

          {/* Red Team Character (Pulling Right) */}
          <div className="absolute left-[60px] top-1/2 -translate-y-1/2">
            <PullingCharacter color="text-red-600" isPulling={position < 0} />
          </div>
        </div>
      </div>

      {/* Status Text */}
      <div className="absolute bottom-4 font-mono font-bold text-slate-400 text-xs tracking-widest uppercase">
        {status === 'playing' ? 'Pull the rope!' : status === 'blue_win' ? 'Blue Wins!' : 'Red Wins!'}
      </div>
    </div>
  );
};

// Simple SVG character component
const PullingCharacter = ({ color, isPulling }: { color: string, isPulling: boolean }) => (
  <svg 
    width="64" 
    height="64" 
    viewBox="0 0 24 24" 
    className={`w-16 h-16 ${color} transition-transform duration-300 ${isPulling ? 'rotate-[-10deg] scale-110' : ''}`}
    fill="currentColor"
  >
    {/* Head */}
    <circle cx="12" cy="4" r="3" />
    {/* Body - leaning back */}
    <path d="M12 7 L9 16 L6 22 M12 7 L15 16 L18 22 M8 10 L16 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    {/* Hard Hat */}
    <path d="M9 2.5 C9 2.5 10 1 12 1 C14 1 15 2.5 15 2.5" stroke="currentColor" strokeWidth="2" fill="yellow" />
  </svg>
);
