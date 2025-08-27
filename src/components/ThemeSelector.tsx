import React from 'react';
import { Palette } from 'lucide-react';
import { useStore } from '../store';
import { themes } from '../themes';

export function ThemeSelector() {
  const { userProgress, setTheme } = useStore();
  const theme = themes[userProgress.theme];

  return (
    <div className="flex items-center space-x-2">
      <Palette className={`w-5 h-5 ${theme.accent}`} />
      <select
        value={userProgress.theme}
        onChange={(e) => setTheme(e.target.value as keyof typeof themes)}
        className={`${theme.bgPrimary} ${theme.text} border-none focus:ring-0 cursor-pointer rounded-md px-2 py-1`}
      >
        {Object.entries(themes).map(([key, t]) => (
          <option key={key} value={key} className={theme.bgPrimary}>
            {t.name}
          </option>
        ))}
      </select>
    </div>
  );
}