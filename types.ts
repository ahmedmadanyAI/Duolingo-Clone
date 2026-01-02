
export enum Language {
  Spanish = 'Spanish',
  French = 'French',
  German = 'German',
  Japanese = 'Japanese',
  Italian = 'Italian',
  Korean = 'Korean'
}

export enum QuestionType {
  MultipleChoice = 'MULTIPLE_CHOICE',
  Translation = 'TRANSLATION'
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  options: string[];
  correctAnswer: string;
  imagePrompt: string;
  imageUrl?: string;
}

export interface Lesson {
  id: string;
  title: string;
  language: Language;
  questions: Question[];
}

export type AppState = 'LANDING' | 'API_KEY_SELECTION' | 'LANGUAGE_SELECT' | 'LOADING_LESSON' | 'QUIZ' | 'SUMMARY';

export enum ImageSize {
  K1 = '1K',
  K2 = '2K',
  K4 = '4K'
}
