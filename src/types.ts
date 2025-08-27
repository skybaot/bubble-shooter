export interface CodeSnippet {
  id: number;
  language: string;
  code: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  notes?: string;
  source?: string;
  category?: string;
}

export interface TypingStats {
  wpm: number;
  accuracy: number;
  time: number;
}

export interface UserProgress {
  completedSnippets: number[];
  bestWPM: number;
  totalPracticeTime: number;
  theme: keyof typeof import('./themes').themes;
}

export interface Theme {
  name: string;
  bgPrimary: string;
  bgSecondary: string;
  text: string;
  accent: string;
  codeBackground: string;
}