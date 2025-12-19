'use client';

import { useState } from 'react';
import LeftPanel from '@/components/LeftPanel';
import RightPanel from '@/components/RightPanel';
import { DataTransformationProvider } from '@/context/DataTransformationContext';

function PageContent() {
  const [speed, setSpeed] = useState('normal');
  const [autoPlay, setAutoPlay] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-gray-700 bg-gray-800 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
            How Data Travels: Object → String → Buffer → Network → Object
          </h1>
          <p className="text-sm sm:text-base text-gray-400">
            Interactive visual learning about data transformation in web communication
          </p>
        </div>
      </header>

      {/* Controls */}
      <div className="border-b border-gray-700 bg-gray-800/50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-4 items-center">
            <label className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <input
                type="checkbox"
                checked={autoPlay}
                onChange={(e) => setAutoPlay(e.target.checked)}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <span className="text-sm font-medium">Auto-run</span>
            </label>
            <select
              value={speed}
              onChange={(e) => setSpeed(e.target.value)}
              className="rounded bg-gray-700 hover:bg-gray-600 px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="slow">Slow</option>
              <option value="normal">Normal</option>
              <option value="fast">Fast</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-2 lg:gap-8">
          <LeftPanel speed={speed} autoPlay={autoPlay} />
          <RightPanel speed={speed} autoPlay={autoPlay} />
        </div>
      </div>

    </div>
  );
}

export default function Page() {
  return (
    <DataTransformationProvider>
      <PageContent />
    </DataTransformationProvider>
  );
}
