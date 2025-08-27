import React from 'react';
import { NavLink } from 'react-router-dom';
import { Code2, BookOpen } from 'lucide-react';
import { ThemeSelector } from './ThemeSelector';
import { useStore } from '../store';
import { themes } from '../themes';

export function Navigation() {
  const { userProgress } = useStore();
  const theme = themes[userProgress.theme];

  return (
    <header className={`${theme.bgSecondary} shadow-sm`}>
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center">
              <Code2 className={`w-8 h-8 ${theme.accent}`} />
              <h1 className={`ml-2 text-2xl font-bold ${theme.text}`}>CodeType</h1>
            </div>
            <nav className="flex space-x-4">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium ${
                    isActive
                      ? `${theme.accent} bg-opacity-10 ${theme.bgPrimary}`
                      : `${theme.text} hover:${theme.accent} hover:bg-opacity-10 hover:${theme.bgPrimary}`
                  }`
                }
              >
                Practice
              </NavLink>
              <NavLink
                to="/docs"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium flex items-center space-x-1 ${
                    isActive
                      ? `${theme.accent} bg-opacity-10 ${theme.bgPrimary}`
                      : `${theme.text} hover:${theme.accent} hover:bg-opacity-10 hover:${theme.bgPrimary}`
                  }`
                }
              >
                <BookOpen className="w-4 h-4" />
                <span>Documentation</span>
              </NavLink>
            </nav>
          </div>
          <ThemeSelector />
        </div>
      </div>
    </header>
  );
}