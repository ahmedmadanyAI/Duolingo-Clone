
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, Language, Lesson, ImageSize } from './types';
import { generateLessonData, generateQuestionImage } from './services/geminiService';

// Sub-components defined below the main App
import Header from './components/Header';
import Landing from './components/Landing';
import LanguageSelector from './components/LanguageSelector';
import QuizView from './components/QuizView';
import Summary from './components/Summary';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('LANDING');
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [score, setScore] = useState(0);
  const [imageSize, setImageSize] = useState<ImageSize>(ImageSize.K1);
  const [loadingStatus, setLoadingStatus] = useState("Preparing your lesson...");

  // Check for API key selection for Veo/Gemini Pro Image features
  const checkApiKey = async () => {
    // @ts-ignore
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
    }
    setAppState('LANGUAGE_SELECT');
  };

  const handleStart = () => {
    checkApiKey();
  };

  const startLesson = async (lang: Language) => {
    setSelectedLanguage(lang);
    setAppState('LOADING_LESSON');
    setLoadingStatus(`Designing your ${lang} lesson...`);
    
    try {
      const newLesson = await generateLessonData(lang);
      
      // We generate the FIRST image immediately so it's ready
      setLoadingStatus(`Visualizing your first challenge...`);
      const firstImg = await generateQuestionImage(newLesson.questions[0].imagePrompt, imageSize);
      newLesson.questions[0].imageUrl = firstImg;
      
      setLesson(newLesson);
      setAppState('QUIZ');
    } catch (error: any) {
      console.error(error);
      if (error.message?.includes("Requested entity was not found")) {
        alert("API Key error. Please re-select your key.");
        // @ts-ignore
        await window.aistudio.openSelectKey();
      }
      setAppState('LANGUAGE_SELECT');
    }
  };

  const finishLesson = (finalScore: number) => {
    setScore(finalScore);
    setAppState('SUMMARY');
  };

  const restart = () => {
    setLesson(null);
    setAppState('LANGUAGE_SELECT');
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-white shadow-xl relative overflow-hidden border-x">
      {appState !== 'LANDING' && appState !== 'LOADING_LESSON' && (
        <Header state={appState} onHome={restart} />
      )}

      <main className="flex-grow">
        {appState === 'LANDING' && (
          <Landing onStart={handleStart} />
        )}

        {appState === 'LANGUAGE_SELECT' && (
          <LanguageSelector 
            onSelect={startLesson} 
            imageSize={imageSize}
            onImageSizeChange={setImageSize}
          />
        )}

        {appState === 'LOADING_LESSON' && (
          <LoadingScreen message={loadingStatus} />
        )}

        {appState === 'QUIZ' && lesson && (
          <QuizView 
            lesson={lesson} 
            onFinish={finishLesson} 
            imageSize={imageSize}
          />
        )}

        {appState === 'SUMMARY' && lesson && (
          <Summary 
            score={score} 
            total={lesson.questions.length} 
            onDone={restart} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
