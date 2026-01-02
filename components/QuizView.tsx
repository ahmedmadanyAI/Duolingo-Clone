
import React, { useState, useEffect, useCallback } from 'react';
import { Lesson, ImageSize } from '../types';
import { generateQuestionImage } from '../services/geminiService';

interface QuizViewProps {
  lesson: Lesson;
  imageSize: ImageSize;
  onFinish: (score: number) => void;
}

const QuizView: React.FC<QuizViewProps> = ({ lesson, imageSize, onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [feedback, setFeedback] = useState<'CORRECT' | 'INCORRECT' | null>(null);
  const [score, setScore] = useState(0);
  const [images, setImages] = useState<Record<number, string>>(
    lesson.questions[0].imageUrl ? { 0: lesson.questions[0].imageUrl } : {}
  );
  const [isLoadingImage, setIsLoadingImage] = useState(false);

  const currentQuestion = lesson.questions[currentIdx];
  const progress = ((currentIdx) / lesson.questions.length) * 100;

  // Prefetch next image
  useEffect(() => {
    const nextIdx = currentIdx + 1;
    if (nextIdx < lesson.questions.length && !images[nextIdx]) {
      const fetchNext = async () => {
        try {
          const img = await generateQuestionImage(lesson.questions[nextIdx].imagePrompt, imageSize);
          setImages(prev => ({ ...prev, [nextIdx]: img }));
        } catch (e) {
          console.error("Image prefetch failed", e);
        }
      };
      fetchNext();
    }
  }, [currentIdx, lesson.questions, imageSize, images]);

  const handleCheck = () => {
    if (!selectedOption) return;

    const correct = selectedOption === currentQuestion.correctAnswer;
    setFeedback(correct ? 'CORRECT' : 'INCORRECT');
    if (correct) setScore(s => s + 1);
    setIsChecking(true);
  };

  const handleContinue = async () => {
    if (currentIdx + 1 < lesson.questions.length) {
      const nextIdx = currentIdx + 1;
      
      // If image isn't ready yet, show small loader
      if (!images[nextIdx]) {
        setIsLoadingImage(true);
        try {
          const img = await generateQuestionImage(lesson.questions[nextIdx].imagePrompt, imageSize);
          setImages(prev => ({ ...prev, [nextIdx]: img }));
        } catch (e) {
           console.error("Fallback image fetch failed", e);
        }
        setIsLoadingImage(false);
      }

      setCurrentIdx(nextIdx);
      setSelectedOption(null);
      setIsChecking(false);
      setFeedback(null);
    } else {
      onFinish(score + (feedback === 'CORRECT' ? 1 : 0));
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Internal Header for Progress */}
      <div className="px-6 py-4 flex items-center gap-4">
        <div className="flex-grow h-4 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#58cc02] transition-all duration-500 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="px-6 flex-grow overflow-y-auto">
        <h2 className="text-2xl font-extrabold text-gray-700 mt-4 mb-8">
          {currentQuestion.prompt}
        </h2>

        {/* AI Generated Image Visual */}
        <div className="w-full aspect-square bg-gray-50 rounded-3xl mb-8 flex items-center justify-center overflow-hidden border-2 border-gray-100 relative shadow-inner">
          {images[currentIdx] ? (
            <img 
              src={images[currentIdx]} 
              alt="Question Visual" 
              className="w-full h-full object-cover animate-fade-in" 
            />
          ) : (
            <div className="flex flex-col items-center">
               <div className="w-10 h-10 border-4 border-[#1cb0f6] border-t-transparent rounded-full animate-spin mb-2"></div>
               <span className="text-xs font-bold text-gray-400">Generating visual...</span>
            </div>
          )}
          {isLoadingImage && (
            <div className="absolute inset-0 bg-white/50 flex items-center justify-center backdrop-blur-sm">
               <div className="w-10 h-10 border-4 border-[#1cb0f6] border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 mb-32">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              disabled={isChecking}
              onClick={() => setSelectedOption(option)}
              className={`p-4 rounded-2xl border-2 text-left font-bold transition-all duo-button border-b-4 ${
                selectedOption === option 
                  ? 'bg-[#ddf4ff] border-[#84d8ff] text-[#1cb0f6]' 
                  : 'bg-white border-gray-200 text-gray-600'
              }`}
            >
              <div className="flex items-center">
                 <span className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center mr-4 text-xs ${
                   selectedOption === option ? 'border-[#84d8ff]' : 'border-gray-200'
                 }`}>
                   {currentQuestion.options.indexOf(option) + 1}
                 </span>
                 {option}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className={`p-6 border-t-2 ${
        feedback === 'CORRECT' ? 'bg-[#d7ffb8] border-[#b8f28b]' : 
        feedback === 'INCORRECT' ? 'bg-[#ffdfe0] border-[#f2baba]' : 
        'bg-white border-gray-100'
      } absolute bottom-0 left-0 right-0 transition-colors`}>
        {feedback && (
          <div className="mb-4 flex items-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
               feedback === 'CORRECT' ? 'bg-white text-[#58cc02]' : 'bg-white text-[#ff4b4b]'
            }`}>
              {feedback === 'CORRECT' ? (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              ) : (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
              )}
            </div>
            <div>
              <h4 className={`text-xl font-extrabold ${
                feedback === 'CORRECT' ? 'text-[#58a700]' : 'text-[#ea2b2b]'
              }`}>
                {feedback === 'CORRECT' ? 'Amazing!' : 'Solution:'}
              </h4>
              {feedback === 'INCORRECT' && (
                <p className="text-[#ea2b2b] font-bold">{currentQuestion.correctAnswer}</p>
              )}
            </div>
          </div>
        )}

        <button
          onClick={feedback ? handleContinue : handleCheck}
          disabled={!selectedOption}
          className={`w-full py-4 rounded-2xl font-extrabold text-lg duo-button border-b-4 tracking-wide uppercase ${
            !selectedOption ? 'bg-gray-200 border-gray-300 text-gray-400' :
            feedback === 'CORRECT' ? 'duo-green border-[#46a302]' :
            feedback === 'INCORRECT' ? 'bg-[#ff4b4b] border-[#ea2b2b] text-white' :
            'duo-green border-[#46a302]'
          }`}
        >
          {feedback ? 'Continue' : 'Check'}
        </button>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default QuizView;
