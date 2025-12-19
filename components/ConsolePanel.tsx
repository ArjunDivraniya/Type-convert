'use client';

import React, { useRef, useEffect } from 'react';
import { useDataTransformation } from '@/context/DataTransformationContext';

export default function ConsolePanel() {
  const { logs } = useDataTransformation();
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getLogColor = (source: string) => {
    if (source.includes('Frontend')) return 'text-blue-400';
    if (source.includes('Backend')) return 'text-green-400';
    if (source.includes('Network')) return 'text-purple-400';
    if (source.includes('Complete')) return 'text-yellow-400';
    return 'text-gray-400';
  };

  return (
    <div className="border-t border-gray-700 bg-gray-900 px-4 py-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 text-lg font-bold text-white">Console Output</h2>
        <div className="max-h-96 overflow-y-auto rounded-lg border border-gray-700 bg-black p-4 font-mono text-sm">
          {logs.length === 0 ? (
            <div className="text-gray-500">Console output will appear here...</div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="mb-2">
                <span className={getLogColor(log.source)}>{log.source}</span>
                <span className="text-gray-400"> &gt;</span>
                <span className="ml-2 text-gray-300">{log.message}</span>
              </div>
            ))
          )}
          <div ref={consoleEndRef} />
        </div>
      </div>
    </div>
  );
}
