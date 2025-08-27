import { create } from 'zustand';
import { UserProgress, TypingStats } from './types';

interface AppState {
  currentStats: TypingStats;
  userProgress: UserProgress;
  updateStats: (stats: Partial<TypingStats>) => void;
  updateProgress: (snippetId: number, stats: TypingStats) => void;
  setTheme: (theme: UserProgress['theme']) => void;
}

const INITIAL_PROGRESS: UserProgress = {
  completedSnippets: [],
  bestWPM: 0,
  totalPracticeTime: 0,
  theme: 'dark',
};

export const useStore = create<AppState>((set) => ({
  currentStats: { wpm: 0, accuracy: 0, time: 0 },
  userProgress: JSON.parse(localStorage.getItem('userProgress') || JSON.stringify(INITIAL_PROGRESS)),
  
  updateStats: (stats) => 
    set((state) => ({ currentStats: { ...state.currentStats, ...stats } })),
  
  updateProgress: (snippetId, stats) => 
    set((state) => {
      const newProgress = {
        ...state.userProgress,
        completedSnippets: [...new Set([...state.userProgress.completedSnippets, snippetId])],
        bestWPM: Math.max(state.userProgress.bestWPM, stats.wpm),
        totalPracticeTime: state.userProgress.totalPracticeTime + stats.time,
      };
      localStorage.setItem('userProgress', JSON.stringify(newProgress));
      return { userProgress: newProgress };
    }),

  setTheme: (theme) =>
    set((state) => {
      const newProgress = {
        ...state.userProgress,
        theme,
      };
      localStorage.setItem('userProgress', JSON.stringify(newProgress));
      return { userProgress: newProgress };
    }),
}));