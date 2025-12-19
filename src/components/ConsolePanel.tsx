'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useDataTransformation } from '@/context/DataTransformationContext';

interface ConsolePanelProps {
  embedded?: boolean;
  heightClass?: string; // e.g., "h-40"
}

export default function ConsolePanel({ embedded = false, heightClass }: ConsolePanelProps) {
  const { logs } = useDataTransformation();

  const getLogColor = (source: string) => {
    if (source.includes('Frontend')) return 'text-blue-400';
    if (source.includes('Backend')) return 'text-green-400';
    if (source.includes('Network')) return 'text-purple-400';
    if (source.includes('Complete')) return 'text-yellow-400';
    return 'text-gray-400';
  };

  const containerClasses = embedded
    ? 'w-full rounded-lg border border-gray-700 bg-gray-900/60 p-3'
    : 'w-full rounded-lg border border-gray-700 bg-gray-900/90 backdrop-blur-sm p-4';

  const headerClasses = embedded
    ? 'mb-3 text-base font-semibold text-white flex items-center gap-2'
    : 'mb-4 text-lg font-bold text-white flex items-center gap-2';

  const innerHeight = heightClass ?? (embedded ? 'h-40' : 'h-64');

  return (
    <div className={containerClasses}>
      <h2 className={headerClasses}>
        <span className="text-green-400">💻</span> Console Output
      </h2>
      <div className={`${innerHeight} overflow-y-auto rounded-lg border border-gray-700 bg-black/90 p-4 font-mono text-sm shadow-lg`}>
          {logs.length === 0 ? (
            <div className="text-gray-600 italic">🔹 Console output will appear here when you send data...</div>
          ) : (
            <div className="space-y-1">
              {logs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="hover:bg-gray-900/40 px-2 py-1 rounded transition-colors"
                >
                  <span className={`font-semibold ${getLogColor(log.source)}`}>{log.source}</span>
                  <span className="text-gray-600"> →</span>
                  <span className="ml-2 text-gray-300">{log.message}</span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
    </div>
  );
}
