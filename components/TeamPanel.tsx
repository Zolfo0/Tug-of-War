import React, { useState, useEffect } from 'react';
import { MathQuestion, Team, Language } from '../types';
import { NumberPad } from './NumberPad';

interface TeamPanelProps {
  team: Team;
  question: MathQuestion;
  onAnswerSubmit: (isCorrect: boolean) => void;
  disabled: boolean;
  language: Language;
}

export const TeamPanel: React.FC<TeamPanelProps> = ({ 
  team, 
  question, 
  onAnswerSubmit,
  disabled,
  language
}) => {
  const [input, setInput] = useState<string>('');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  const isBlue = team === 'blue';
  
  // Clear input when question changes
  useEffect(() => {
    setInput('');
    setFeedback('none');
  }, [question.id]);

  const handleNumberClick = (num: number) => {
    if (input.length < 5) {
      setInput(prev => prev + num.toString());
    }
  };

  const handleClear = () => {
    setInput('');
  };

  const handleSubmit = () => {
    if (!input) return;
    
    const numInput = parseInt(input, 10);
    const isCorrect = numInput === question.answer;

    if (isCorrect) {
      setFeedback('correct');
      // Small delay before notifying parent to allow animation
      setTimeout(() => {
        onAnswerSubmit(true);
      }, 300);
    } else {
      setFeedback('wrong');
      // Shake effect and clear
      setTimeout(() => {
        setInput('');
        setFeedback('none');
        onAnswerSubmit(false); // Notify parent it was wrong so we can generate new question if needed
      }, 800);
    }
  };

  const teamNameEn = isBlue ? 'Team 1' : 'Team 2';
  const teamNameAr = isBlue ? 'الفريق ١' : 'الفريق ٢';
  const teamName = language === 'ar' ? teamNameAr : teamNameEn;
  const submitLabel = language === 'ar' ? 'اسحب' : 'PULL';

  return (
    <div className={`
      flex flex-col w-full max-w-md mx-auto bg-white rounded-2xl overflow-hidden shadow-xl border-2
      ${isBlue ? 'border-blue-100' : 'border-red-100'}
      transform transition-all duration-300
      ${disabled ? 'opacity-50 grayscale' : 'opacity-100'}
    `}>
      {/* Header */}
      <div className={`py-3 sm:py-4 px-6 text-center ${isBlue ? 'bg-blue-600' : 'bg-red-600'}`}>
        <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-widest">
          {teamName}
        </h2>
      </div>

      <div className="p-4 sm:p-6 flex flex-col gap-4 sm:gap-6">
        {/* Question Display */}
        <div className={`
          text-center py-4 sm:py-6 px-4 rounded-xl border-2
          ${isBlue ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-red-50 border-red-200 text-red-900'}
        `}>
          <div className="text-3xl sm:text-4xl font-black font-mono tracking-tight" dir="ltr">
            {question.text}
          </div>
        </div>

        {/* Input Field */}
        <div className={`
          relative h-14 sm:h-16 w-full bg-yellow-100 border-2 rounded-lg flex items-center justify-center
          ${feedback === 'wrong' ? 'border-red-500 animate-shake' : 'border-yellow-300'}
          ${feedback === 'correct' ? 'border-green-500 bg-green-100' : ''}
        `}>
          <span className="text-3xl font-mono font-bold text-slate-800">
            {input}
            <span className="animate-pulse text-slate-400">|</span>
          </span>
          
          {/* Feedback Icon */}
          {feedback === 'correct' && (
            <div className="absolute right-4 text-green-600 text-2xl animate-bounce">✓</div>
          )}
          {feedback === 'wrong' && (
            <div className="absolute right-4 text-red-600 text-2xl animate-pulse">✕</div>
          )}
        </div>

        {/* Keypad */}
        <NumberPad 
          onNumberClick={handleNumberClick}
          onClear={handleClear}
          onSubmit={handleSubmit}
          submitLabel={submitLabel}
          disabled={disabled}
        />
      </div>
    </div>
  );
};
