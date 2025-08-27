import React from 'react';
import { Trophy, Clock, Target } from 'lucide-react';
import { useStore } from '../store';

export function Stats() {
  const { currentStats, userProgress } = useStore();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Current WPM</p>
            <p className="text-3xl font-bold">{currentStats.wpm}</p>
          </div>
          <Trophy className="w-8 h-8 text-yellow-500" />
        </div>
        <p className="text-sm text-gray-500 mt-2">Best: {userProgress.bestWPM} WPM</p>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Accuracy</p>
            <p className="text-3xl font-bold">{currentStats.accuracy}%</p>
          </div>
          <Target className="w-8 h-8 text-green-500" />
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Practice Time</p>
            <p className="text-3xl font-bold">{Math.round(userProgress.totalPracticeTime / 60)}m</p>
          </div>
          <Clock className="w-8 h-8 text-blue-500" />
        </div>
      </div>
    </div>
  );
}