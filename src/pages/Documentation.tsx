import React, { useState, useEffect } from 'react';
import { Search, BookOpen, ExternalLink, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useStore } from '../store';
import { themes } from '../themes';

interface DocSource {
  language: string;
  url: string;
  selector: string;
}

const DOC_SOURCES: DocSource[] = [
  {
    language: 'javascript',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
    selector: '.main-page-content',
  },
  {
    language: 'python',
    url: 'https://docs.python.org/3/',
    selector: '.document',
  },
  {
    language: 'typescript',
    url: 'https://www.typescriptlang.org/docs/',
    selector: '.markdown',
  },
  // Add more sources as needed
];

export function Documentation() {
  const { userProgress } = useStore();
  const theme = themes[userProgress.theme];
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchDocs = async (language: string) => {
    setLoading(true);
    setError('');
    try {
      const source = DOC_SOURCES.find(s => s.language === language);
      if (!source) {
        throw new Error('Documentation source not found');
      }

      const response = await axios.get(`/api/docs?url=${encodeURIComponent(source.url)}`);
      setContent(response.data.content);
    } catch (err) {
      setError('Failed to load documentation. Please try again later.');
      console.error('Error fetching docs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedLanguage) {
      fetchDocs(selectedLanguage);
    }
  }, [selectedLanguage]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className={`${theme.bgSecondary} rounded-lg shadow-lg p-6`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <BookOpen className={`w-6 h-6 ${theme.accent}`} />
            <h1 className={`text-2xl font-bold ${theme.text}`}>Language Documentation</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${theme.text} opacity-50`} />
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className={`${theme.bgPrimary} ${theme.text} pl-10 pr-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none`}
              >
                <option value="">Select a language</option>
                {DOC_SOURCES.map(source => (
                  <option key={source.language} value={source.language}>
                    {source.language.charAt(0).toUpperCase() + source.language.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            {selectedLanguage && (
              <a
                href={DOC_SOURCES.find(s => s.language === selectedLanguage)?.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center space-x-1 ${theme.accent} hover:opacity-80`}
              >
                <span>Official Docs</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <div className={`${theme.bgPrimary} rounded-lg p-6 min-h-[400px]`}>
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className={`w-8 h-8 ${theme.accent} animate-spin`} />
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-red-500">{error}</p>
            </div>
          ) : !selectedLanguage ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <BookOpen className={`w-16 h-16 ${theme.text} opacity-20`} />
              <p className={`${theme.text} opacity-60`}>Select a language to view its documentation</p>
            </div>
          ) : (
            <div 
              className={`prose prose-sm max-w-none ${theme.text}`}
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
        </div>
      </div>
    </div>
  );
}