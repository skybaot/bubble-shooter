import React, { useState, useEffect, useRef } from 'react';
import { Code, Timer, Target } from 'lucide-react';
import hljs from 'highlight.js';
import 'highlight.js/styles/github-dark.css';
import { useStore } from '../store';
import { CodeSnippet } from '../types';
import { CharacterDisplay } from './CharacterDisplay';

interface Props {
  snippet: CodeSnippet;
  onComplete: () => void;
}

export function TypingInterface({ snippet, onComplete }: Props) {
  const [input, setInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { updateStats, updateProgress } = useStore();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (input && !startTime) {
      setStartTime(Date.now());
    }
  }, [input, startTime]);

  const calculateStats = () => {
    if (!startTime) return;
    
    const timeElapsed = (Date.now() - startTime) / 1000;
    const words = snippet.code.length / 5;
    const wpm = Math.round((words / timeElapsed) * 60);
    const accuracy = Math.round((snippet.code.length - getErrors()) / snippet.code.length * 100);

    updateStats({ wpm, accuracy, time: timeElapsed });
    updateProgress(snippet.id, { wpm, accuracy, time: timeElapsed });
  };

  const getErrors = () => {
    return [...input].reduce((count, char, i) => 
      count + (char !== snippet.code[i] ? 1 : 0), 0);
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newInput = e.target.value;
    setInput(newInput);
    setCurrentPosition(newInput.length);

    if (newInput === snippet.code) {
      setIsComplete(true);
      calculateStats();
      onComplete();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-gray-900 rounded-lg p-6 shadow-xl">
        <pre className="text-lg hidden">
          <code 
            className={`language-${snippet.language}`}
            dangerouslySetInnerHTML={{ 
              __html: hljs.highlight(snippet.code, { language: snippet.language }).value 
            }} 
          />
        </pre>
        <CharacterDisplay 
          text={snippet.code}
          input={input}
          currentPosition={currentPosition}
        />
      </div>

      <div className="relative">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={handleInput}
          className="w-full h-24 p-4 text-lg bg-white rounded-lg shadow-inner focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono opacity-50"
          placeholder="Start typing..."
          disabled={isComplete}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
        
        <div className="absolute top-4 right-4 flex space-x-4 text-gray-500">
          <div className="flex items-center">
            <Code className="w-4 h-4 mr-2" />
            <span>{snippet.language}</span>
          </div>
          <div className="flex items-center">
            <Timer className="w-4 h-4 mr-2" />
            <span>{startTime ? Math.round((Date.now() - startTime) / 1000) : 0}s</span>
          </div>
          <div className="flex items-center">
            <Target className="w-4 h-4 mr-2" />
            <span>{Math.round((input.length / snippet.code.length) * 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}