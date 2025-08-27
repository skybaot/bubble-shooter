import React, { useState } from 'react';
import { Book, ExternalLink, Filter } from 'lucide-react';
import { CodeSnippet } from '../types';
import { themes } from '../themes';
import { useStore } from '../store';

interface Props {
  snippets: CodeSnippet[];
  onSelect: (snippet: CodeSnippet) => void;
  currentSnippetId: number;
}

export function SnippetLibrary({ snippets, onSelect, currentSnippetId }: Props) {
  const { userProgress } = useStore();
  const theme = themes[userProgress.theme];
  const [filter, setFilter] = useState({
    language: '',
    difficulty: '',
    category: '',
  });

  const categories = [...new Set(snippets.map(s => s.category))];
  const languages = [...new Set(snippets.map(s => s.language))];
  const difficulties = ['easy', 'medium', 'hard'];

  const filteredSnippets = snippets.filter(snippet => 
    (!filter.language || snippet.language === filter.language) &&
    (!filter.difficulty || snippet.difficulty === filter.difficulty) &&
    (!filter.category || snippet.category === filter.category)
  );

  return (
    <div className={`${theme.bgSecondary} rounded-lg shadow-lg p-6 mb-8`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Book className={theme.accent} />
          <h2 className={`text-lg font-semibold ${theme.text}`}>Snippet Library</h2>
        </div>
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/trending"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center space-x-1 text-sm ${theme.accent} hover:opacity-80`}
          >
            <span>Find more on GitHub</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <Filter className={`w-5 h-5 ${theme.accent}`} />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={filter.language}
          onChange={(e) => setFilter(f => ({ ...f, language: e.target.value }))}
          className={`${theme.bgPrimary} ${theme.text} rounded-md px-3 py-1 text-sm`}
        >
          <option value="">All Languages</option>
          {languages.map(lang => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>

        <select
          value={filter.difficulty}
          onChange={(e) => setFilter(f => ({ ...f, difficulty: e.target.value }))}
          className={`${theme.bgPrimary} ${theme.text} rounded-md px-3 py-1 text-sm`}
        >
          <option value="">All Difficulties</option>
          {difficulties.map(diff => (
            <option key={diff} value={diff}>{diff}</option>
          ))}
        </select>

        <select
          value={filter.category}
          onChange={(e) => setFilter(f => ({ ...f, category: e.target.value }))}
          className={`${theme.bgPrimary} ${theme.text} rounded-md px-3 py-1 text-sm`}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSnippets.map((snippet) => (
          <button
            key={snippet.id}
            onClick={() => onSelect(snippet)}
            className={`p-4 rounded-lg ${
              snippet.id === currentSnippetId
                ? 'ring-2 ring-blue-500'
                : 'hover:ring-2 hover:ring-blue-500/50'
            } ${theme.bgPrimary} transition-all text-left`}
          >
            <h3 className={`font-semibold mb-2 ${theme.text}`}>{snippet.title}</h3>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${
                snippet.difficulty === 'easy' ? 'text-green-400' :
                snippet.difficulty === 'medium' ? 'text-yellow-400' :
                'text-red-400'
              }`}>
                {snippet.difficulty}
              </span>
              <span className={`text-sm ${theme.accent}`}>{snippet.language}</span>
            </div>
            {snippet.category && (
              <span className={`text-xs ${theme.text} opacity-75 bg-opacity-20 rounded px-2 py-0.5 ${theme.bgSecondary}`}>
                {snippet.category}
              </span>
            )}
            {snippet.notes && (
              <p className={`text-sm mt-2 ${theme.text} opacity-75`}>{snippet.notes}</p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}