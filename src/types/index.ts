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
