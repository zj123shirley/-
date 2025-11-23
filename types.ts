export interface Landmark {
  id: string;
  name: string;
  description: string;
  emoji: string; // Used as a simple icon
  tags: string[];
}

export enum GameState {
  SELECTING,
  TRAVELING,
  CHECKING_IN,
}

export interface QuizOption {
  text: string;
  isCorrect: boolean;
}

export interface GeneratedContent {
  hippoThought: string; // A short, funny 1-sentence thought
  story: string; // The main description
  quiz: {
    question: string;
    options: string[]; // Simple array of strings
    answerIndex: number; // Index of correct answer
    explanation: string; // Why it's correct
  };
}