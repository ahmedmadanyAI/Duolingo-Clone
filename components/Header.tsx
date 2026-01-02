
import React from 'react';
import { AppState } from '../types';

interface HeaderProps {
  state: AppState;
  onHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ state, onHome }) => {
  return (
    <header className="px-4 py-4 flex items-center justify-between border-b-2 border-gray-100">
      <button 
        onClick={onHome}
        className="text-gray-400 hover:text-gray-600 transition-colors p-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      {state === 'QUIZ' ? (
        <div className="flex-grow mx-4">
           {/* Progress bar is handled inside QuizView for granular control */}
        </div>
      ) : (
        <h1 className="text-xl font-extrabold text-[#58cc02] tracking-wider">LINGUO</h1>
      )}

      <div className="w-10"></div> {/* Spacer */}
    </header>
  );
};

export default Header;
