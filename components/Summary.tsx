
import React from 'react';

interface SummaryProps {
  score: number;
  total: number;
  onDone: () => void;
}

const Summary: React.FC<SummaryProps> = ({ score, total, onDone }) => {
  const percentage = Math.round((score / total) * 100);
  
  return (
    <div className="h-full flex flex-col p-8 items-center justify-center space-y-8">
      <div className="text-center">
        <div className="text-8xl mb-4">🏆</div>
        <h2 className="text-3xl font-extrabold text-[#ffc800]">Lesson Complete!</h2>
        <p className="text-gray-500 font-bold text-lg mt-2">You're making great progress.</p>
      </div>

      <div className="w-full grid grid-cols-2 gap-4">
        <div className="bg-[#ffc800] p-6 rounded-2xl border-b-4 border-[#e5a400] text-center text-white">
          <p className="text-xs font-black uppercase tracking-widest opacity-80">Total XP</p>
          <p className="text-3xl font-black">{score * 10}</p>
        </div>
        <div className="bg-[#1cb0f6] p-6 rounded-2xl border-b-4 border-[#1899d6] text-center text-white">
          <p className="text-xs font-black uppercase tracking-widest opacity-80">Accuracy</p>
          <p className="text-3xl font-black">{percentage}%</p>
        </div>
      </div>

      <div className="w-full pt-12">
        <button 
          onClick={onDone}
          className="w-full py-4 px-8 rounded-2xl font-extrabold text-lg duo-button duo-green border-b-4 border-[#46a302] uppercase tracking-wide"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Summary;
