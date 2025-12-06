import React from 'react';

interface NumberPadProps {
  onNumberClick: (num: number) => void;
  onClear: () => void;
  onSubmit: () => void;
  submitLabel: string;
  disabled?: boolean;
}

export const NumberPad: React.FC<NumberPadProps> = ({ 
  onNumberClick, 
  onClear, 
  onSubmit, 
  submitLabel,
  disabled = false 
}) => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className="w-full max-w-[280px] mx-auto">
      <div className="grid grid-cols-3 gap-2 mb-2">
        {numbers.map((num) => (
          <button
            key={num}
            onClick={() => !disabled && onNumberClick(num)}
            className="h-12 sm:h-14 bg-white hover:bg-slate-50 active:bg-slate-100 rounded-lg shadow-sm border border-slate-200 text-xl font-bold text-slate-700 transition-colors touch-manipulation"
            disabled={disabled}
          >
            {num}
          </button>
        ))}
        
        {/* Bottom Row: Clear, 0, Submit */}
        <button
          onClick={onClear}
          className="h-12 sm:h-14 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-lg shadow-sm font-bold text-lg transition-colors touch-manipulation"
          disabled={disabled}
        >
          C
        </button>
        
        <button
          onClick={() => !disabled && onNumberClick(0)}
          className="h-12 sm:h-14 bg-white hover:bg-slate-50 active:bg-slate-100 rounded-lg shadow-sm border border-slate-200 text-xl font-bold text-slate-700 transition-colors touch-manipulation"
          disabled={disabled}
        >
          0
        </button>
        
        <button
          onClick={onSubmit}
          className="h-12 sm:h-14 bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-700 text-white rounded-lg shadow-sm font-bold text-sm uppercase tracking-wide transition-colors touch-manipulation"
          disabled={disabled}
        >
          {submitLabel}
        </button>
      </div>
    </div>
  );
};
