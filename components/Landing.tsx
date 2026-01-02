
import React from 'react';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 space-y-12">
      <div className="relative group">
        <div className="w-32 h-32 bg-[#58cc02] rounded-3xl flex items-center justify-center duo-button">
          <span className="text-6xl">🦉</span>
        </div>
        <div className="absolute -top-4 -right-4 bg-[#ff4b4b] text-white px-2 py-1 rounded-full text-xs font-bold animate-bounce">
          AI
        </div>
      </div>

      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-[#58cc02] tracking-tighter">linguo</h1>
        <p className="text-xl font-bold text-gray-500">Learn languages with the power of Gemini.</p>
      </div>

      <div className="w-full space-y-4 mt-8">
        <button 
          onClick={onStart}
          className="w-full py-4 px-8 rounded-2xl font-extrabold text-lg duo-button duo-green border-b-4 border-[#46a302] uppercase tracking-wide"
        >
          Get Started
        </button>
        <button 
          className="w-full py-4 px-8 rounded-2xl font-extrabold text-lg duo-button duo-white border-b-4 border-gray-300 uppercase tracking-wide"
        >
          I already have an account
        </button>
      </div>
    </div>
  );
};

export default Landing;
