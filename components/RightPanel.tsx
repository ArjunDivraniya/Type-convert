'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useDataTransformation } from '@/context/DataTransformationContext';

interface RightPanelProps {
  speed: string;
  autoPlay: boolean;
}

export default function RightPanel({ speed, autoPlay }: RightPanelProps) {
  const { currentStep, userObject, jsonString, buffer } = useDataTransformation();

  const animationDuration = useMemo(() => {
    switch (speed) {
      case 'slow':
        return 2;
      case 'fast':
        return 0.5;
      default:
        return 1;
    }
  }, [speed]);

  const renderObjectCard = (title: string, data: any, color: string) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: animationDuration }}
      className={`rounded-lg border-2 p-4 ${
        color === 'blue'
          ? 'border-blue-500 bg-blue-500/10'
          : color === 'yellow'
            ? 'border-yellow-500 bg-yellow-500/10'
            : color === 'red'
              ? 'border-red-500 bg-red-500/10'
              : 'border-green-500 bg-green-500/10'
      }`}
    >
      <h4 className="mb-2 text-sm font-bold text-gray-300">{title}</h4>
      <div className="font-mono text-xs text-gray-400">
        {typeof data === 'object' ? JSON.stringify(data, null, 2) : String(data).substring(0, 100)}
      </div>
    </motion.div>
  );

  const renderTransformationFlow = () => {
    if (currentStep === 0 && userObject) {
      return (
        <div className="space-y-4">
          {renderObjectCard('JavaScript Object (Memory)', userObject, 'blue')}
          <div className="text-center text-sm text-gray-400">
            ✓ Object created in memory
          </div>
        </div>
      );
    }

    if (currentStep === 1 && jsonString) {
      return (
        <div className="space-y-4">
          {renderObjectCard('JSON String', jsonString, 'yellow')}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: animationDuration * 0.5, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-2xl text-yellow-400">↓</div>
            <div className="text-xs text-gray-400">Network-safe format</div>
          </motion.div>
        </div>
      );
    }

    if (currentStep === 2 && buffer) {
      return (
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: animationDuration }}
            className="rounded-lg border-2 border-red-500 bg-red-500/10 p-4"
          >
            <h4 className="mb-3 text-sm font-bold text-gray-300">Buffer (Uint8Array)</h4>
            <div className="grid grid-cols-4 gap-2">
              {buffer.slice(0, 12).map((byte, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="rounded bg-red-600 p-2 text-center text-xs font-semibold text-white"
                >
                  {byte}
                </motion.div>
              ))}
              {buffer.length > 12 && (
                <div className="rounded bg-red-600 p-2 text-center text-xs font-semibold text-white">
                  ...
                </div>
              )}
            </div>
            <div className="mt-3 text-xs text-gray-400">Total: {buffer.length} bytes</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: animationDuration * 0.5, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-2xl text-red-400">↓</div>
            <div className="text-xs text-gray-400">Binary data ready for transmission</div>
          </motion.div>
        </div>
      );
    }

    if (currentStep === 3 && buffer) {
      return (
        <div className="space-y-4">
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            transition={{ duration: animationDuration * 2, repeat: 0 }}
            className="relative h-24 overflow-hidden rounded-lg bg-gray-700/50 p-4"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: animationDuration * 2, repeat: 0 }}
                className="flex items-center gap-2 whitespace-nowrap"
              >
                <span className="inline-block rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
                  Frontend
                </span>
                <span className="text-xl text-red-400">→</span>
                <span className="inline-block rounded bg-purple-500 px-2 py-1 text-xs font-bold text-white">
                  Internet
                </span>
                <span className="text-xl text-red-400">→</span>
                <span className="inline-block rounded bg-green-500 px-2 py-1 text-xs font-bold text-white">
                  Backend
                </span>
              </motion.div>
            </div>
            <div className="relative flex items-center justify-around">
              <div className="text-2xl">📤</div>
              <div className="text-2xl">🌐</div>
              <div className="text-2xl">📥</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: animationDuration * 0.5, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-xs text-gray-400">Data traveling through network pipeline...</div>
          </motion.div>
        </div>
      );
    }

    if (currentStep === 4 && jsonString) {
      return (
        <div className="space-y-4">
          {renderObjectCard('Received String (Backend)', jsonString, 'yellow')}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: animationDuration * 0.5, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-2xl text-green-400">↓</div>
            <div className="text-xs text-gray-400">Decoded from bytes</div>
          </motion.div>
        </div>
      );
    }

    if (currentStep === 5 && userObject) {
      return (
        <div className="space-y-4">
          {renderObjectCard('Reconstructed Object (Backend)', userObject, 'green')}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: animationDuration * 0.5, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-3xl">✨</div>
            <div className="text-xs text-gray-400 mt-2">Transformation cycle complete!</div>
          </motion.div>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-600 bg-gray-800/50 p-8 text-center">
        <div>
          <div className="text-4xl mb-2">🚀</div>
          <p className="text-sm text-gray-400">Click "Send Data" to start the transformation</p>
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-lg border border-gray-700 bg-gray-800 p-6">
      <h2 className="mb-6 text-xl font-bold text-white">Visual Animation & Data Flow</h2>
      <div className="space-y-4">{renderTransformationFlow()}</div>

      {/* Legend */}
      <div className="mt-8 grid grid-cols-2 gap-3 border-t border-gray-700 pt-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-blue-500"></div>
          <span className="text-gray-400">JavaScript Object</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
          <span className="text-gray-400">JSON String</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500"></div>
          <span className="text-gray-400">Buffer / Bytes</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-green-500"></div>
          <span className="text-gray-400">Backend Object</span>
        </div>
      </div>
    </div>
  );
}
