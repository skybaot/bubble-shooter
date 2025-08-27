import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { TypingInterface } from '../components/TypingInterface';
import { Stats } from '../components/Stats';
import { SnippetLibrary } from '../components/SnippetLibrary';
import { codeSnippets } from '../data/snippets';
import { themes } from '../themes';
import { useStore } from '../store';

export function Practice() {
  const [currentSnippetIndex, setCurrentSnippetIndex] = useState(0);
  const { userProgress } = useStore();
  const theme = themes[userProgress.theme];

  const handleComplete = () => {
    setTimeout(() => {
      setCurrentSnippetIndex((prev) => 
        (prev + 1) % codeSnippets.length
      );
    }, 1500);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-end mb-4">
        <div className={`flex items-center text-sm ${theme.text} opacity-75`}>
          <GraduationCap className="w-5 h-5 mr-1" />
          <span>Practice makes perfect</span>
        </div>
      </div>

      <Stats />
      
      <SnippetLibrary 
        snippets={codeSnippets}
        onSelect={(snippet) => setCurrentSnippetIndex(
          codeSnippets.findIndex(s => s.id === snippet.id)
        )}
        currentSnippetId={codeSnippets[currentSnippetIndex].id}
      />

      <div className={`mb-8 ${theme.bgSecondary} p-6 rounded-lg shadow-lg`}>
        <h2 className={`text-2xl font-bold ${theme.text} mb-2`}>
          {codeSnippets[currentSnippetIndex].title}
        </h2>
        <div className="flex items-center space-x-4">
          <span className={`px-2 py-1 rounded text-sm ${
            codeSnippets[currentSnippetIndex].difficulty === 'easy' ? 'bg-green-900/20 text-green-400' :
            codeSnippets[currentSnippetIndex].difficulty === 'medium' ? 'bg-yellow-900/20 text-yellow-400' :
            'bg-red-900/20 text-red-400'
          }`}>
            {codeSnippets[currentSnippetIndex].difficulty}
          </span>
          <span className={`text-sm ${theme.text} opacity-75`}>
            Language: {codeSnippets[currentSnippetIndex].language}
          </span>
          {codeSnippets[currentSnippetIndex].source && (
            <span className={`text-sm ${theme.text} opacity-75`}>
              Source: {codeSnippets[currentSnippetIndex].source}
            </span>
          )}
        </div>
        {codeSnippets[currentSnippetIndex].notes && (
          <p className={`mt-2 text-sm ${theme.text} opacity-75`}>
            {codeSnippets[currentSnippetIndex].notes}
          </p>
        )}
      </div>

      <TypingInterface 
        snippet={codeSnippets[currentSnippetIndex]}
        onComplete={handleComplete}
      />
    </main>
  );
}