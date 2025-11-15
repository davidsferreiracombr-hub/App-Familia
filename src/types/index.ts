export type Brincadeira = {
  id: number;
  title: string;
  category: string;
  ageRange: string;
  materials: string[];
  durationMinutes: number;
  steps: string[];
  tips: string;
};

export type Question = {
  id: number;
  question: string;
  options: string[];
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
};

export type QuizCategory = {
  id: string;
  title: string;
  icon: string;
  questions: Question[];
};

export type QuizRoom = {
  id: string;
  name: string;
  hostId: string;
  players: string[]; // array of user UIDs
  playerNames: Record<string, string>; // map of UID to player name
  playerScores: Record<string, number>; // map of UID to score
  status: 'waiting' | 'playing' | 'finished';
  categoryId?: string;
  questions: Question[];
  currentQuestionIndex: number;
};
