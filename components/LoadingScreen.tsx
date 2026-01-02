
import React from 'react';

interface LoadingScreenProps {
  message: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ message }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center p-12 text-center">
      <div className="mb-8 relative">
        <div className="w-24 h-24 bg-[#1cb0f6] rounded-full animate-pulse flex items-center justify-center">
          <span className="text-4xl animate-bounce">✨</span>
        </div>
        <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
            <div className="w-6 h-6 border-4 border-[#1cb0f6] border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
      <h3 className="text-2xl font-extrabold text-gray-700 mb-2">Generating Lesson...</h3>
      <p className="text-gray-500 font-bold">{message}</p>
      <div className="mt-12 max-w-xs w-full bg-gray-100 h-3 rounded-full overflow-hidden">
        <div className="h-full bg-[#1cb0f6] animate-[shimmer_2s_infinite]" style={{ width: '100%' }}></div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
