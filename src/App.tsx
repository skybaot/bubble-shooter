import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Practice } from './pages/Practice';
import { Documentation } from './pages/Documentation';
import { themes } from './themes';
import { useStore } from './store';

function App() {
  const { userProgress } = useStore();
  const theme = themes[userProgress.theme];

  return (
    <BrowserRouter>
      <div className={`min-h-screen ${theme.bgPrimary}`}>
        <Navigation />
        <Routes>
          <Route path="/" element={<Practice />} />
          <Route path="/docs" element={<Documentation />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}