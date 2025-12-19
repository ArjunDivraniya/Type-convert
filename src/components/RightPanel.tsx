'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useDataTransformation } from '@/context/DataTransformationContext';
import ConsolePanel from '@/components/ConsolePanel';
import StepsPanel from '@/components/StepsPanel';

interface RightPanelProps {
  speed: string;
  autoPlay: boolean;
}

export default function RightPanel({ speed, autoPlay }: RightPanelProps) {
  const { currentStep, userObject, jsonString, buffer } = useDataTransformation();

  const animationDuration = useMemo(() => {
    switch (speed) {
      case 'slow':
        return 4;
      case 'fast':
        return 1.5;
      default:
        return 2.5;
    }
  }, [speed]);

  const renderObjectCard = (title: string, data: any, color: string) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: animationDuration * 0.3, ease: "easeOut" }}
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
      <div className="font-mono text-xs text-gray-400 max-h-32 overflow-y-auto">
        {typeof data === 'object' ? JSON.stringify(data, null, 2) : String(data).substring(0, 150)}
      </div>
    </motion.div>
  );

  const renderTransformationFlow = () => {
    if (currentStep === 0 && userObject) {
      return (
        <motion.div
          key="step0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: animationDuration * 0.3 }}
          className="space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animationDuration * 0.2 }}
            className="rounded-lg bg-blue-500/10 border border-blue-500/30 p-3 text-center"
          >
            <p className="text-sm text-blue-300 font-medium">📦 Step 1: Original Data</p>
            <p className="text-xs text-gray-400 mt-1">This is your JavaScript object stored in browser memory</p>
          </motion.div>
          {renderObjectCard('JavaScript Object (Memory)', userObject, 'blue')}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: animationDuration * 0.15, duration: animationDuration * 0.2 }}
            className="text-center text-sm text-gray-400"
          >
            ✓ Object created in memory
          </motion.div>
        </motion.div>
      );
    }

    if (currentStep === 1 && jsonString) {
      return (
        <motion.div
          key="step1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: animationDuration * 0.3 }}
          className="space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animationDuration * 0.2 }}
            className="rounded-lg bg-yellow-500/10 border border-yellow-500/30 p-3 text-center"
          >
            <p className="text-sm text-yellow-300 font-medium">🔤 Step 2: JSON.stringify()</p>
            <p className="text-xs text-gray-400 mt-1">Converting object to JSON string for transmission</p>
          </motion.div>
          {renderObjectCard('JSON String', jsonString, 'yellow')}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: animationDuration * 0.15, duration: animationDuration * 0.2 }}
            className="text-center"
          >
            <div className="text-2xl text-yellow-400">↓</div>
            <div className="text-xs text-gray-400">Network-safe format</div>
          </motion.div>
        </motion.div>
      );
    }

    if (currentStep === 2 && buffer) {
      return (
        <motion.div
          key="step2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: animationDuration * 0.3 }}
          className="space-y-4"
        >
          <motion.div            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animationDuration * 0.2 }}
            className="rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-center"
          >
            <p className="text-sm text-red-300 font-medium">⚡ Step 3: Encode to Buffer</p>
            <p className="text-xs text-gray-400 mt-1">Converting string to bytes (binary data) for network transfer</p>
          </motion.div>
          <motion.div            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animationDuration * 0.3 }}
            className="rounded-lg border-2 border-red-500 bg-red-500/10 p-4"
          >
            <h4 className="mb-3 text-sm font-bold text-gray-300">Buffer (Uint8Array)</h4>
            <div className="grid grid-cols-4 gap-2">
              {buffer.slice(0, 12).map((byte, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ 
                    delay: i * animationDuration * 0.03,
                    duration: animationDuration * 0.2,
                    type: "spring",
                    stiffness: 100
                  }}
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
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: animationDuration * 0.2, duration: animationDuration * 0.2 }}
            className="text-center"
          >
            <div className="text-2xl text-red-400">↓</div>
            <div className="text-xs text-gray-400">Binary data ready for transmission</div>
          </motion.div>
        </motion.div>
      );
    }

    if (currentStep === 3 && buffer) {
      return (
        <motion.div
          key="step3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: animationDuration * 0.3 }}
          className="space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animationDuration * 0.2 }}
            className="rounded-lg bg-purple-500/10 border border-purple-500/30 p-3 text-center"
          >
            <p className="text-sm text-purple-300 font-medium">🌐 Step 4: Network Transfer</p>
            <p className="text-xs text-gray-400 mt-1">Sending binary data through HTTP request to backend server</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: animationDuration * 0.3 }}
            className="relative h-24 overflow-hidden rounded-lg bg-gray-700/50 p-4"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ x: ['-120%', '120%'] }}
                transition={{ 
                  duration: animationDuration * 2,
                  repeat: 0,
                  ease: "linear"
                }}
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
            transition={{ delay: animationDuration * 0.15, duration: animationDuration * 0.2 }}
            className="text-center"
          >
            <div className="text-xs text-gray-400">⚡ Data traveling through network pipeline...</div>
          </motion.div>
        </motion.div>
      );
    }

    if (currentStep === 4 && jsonString) {
      return (
        <motion.div
          key="step4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: animationDuration * 0.3 }}
          className="space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animationDuration * 0.2 }}
            className="rounded-lg bg-green-500/10 border border-green-500/30 p-3 text-center"
          >
            <p className="text-sm text-green-300 font-medium">📥 Step 5: Received by Backend</p>
            <p className="text-xs text-gray-400 mt-1">Server decoded bytes back to JSON string</p>
          </motion.div>
          {renderObjectCard('Received String (Backend)', jsonString, 'yellow')}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: animationDuration * 0.15, duration: animationDuration * 0.2 }}
            className="text-center"
          >
            <div className="text-2xl text-green-400">↓</div>
            <div className="text-xs text-gray-400">Decoded from bytes</div>
          </motion.div>
        </motion.div>
      );
    }

    if (currentStep === 5 && userObject) {
      return (
        <motion.div
          key="step5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: animationDuration * 0.3 }}
          className="space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animationDuration * 0.2 }}
            className="rounded-lg bg-green-500/10 border border-green-500/30 p-3 text-center"
          >
            <p className="text-sm text-green-300 font-medium">✨ Step 6: JSON.parse()</p>
            <p className="text-xs text-gray-400 mt-1">Backend converts JSON string back to JavaScript object</p>
          </motion.div>
          {renderObjectCard('Reconstructed Object (Backend)', userObject, 'green')}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: animationDuration * 0.15, duration: animationDuration * 0.25, type: "spring" }}
            className="text-center"
          >
            <div className="text-4xl">✨</div>
            <div className="text-xs text-gray-400 mt-2 font-semibold">Transformation cycle complete!</div>
          </motion.div>
        </motion.div>
      );
    }

    return (
      <motion.div
        key="step-empty"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: animationDuration * 0.3 }}
        className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-600 bg-gray-800/50 p-8 text-center min-h-64"
      >
        <div>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: animationDuration * 1.5, repeat: Infinity }}
            className="text-4xl mb-2"
          >
            🚀
          </motion.div>
          <p className="text-sm text-gray-400">Click "Send Data" to start the transformation</p>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="rounded-lg border border-gray-700 bg-gray-800 p-6 shadow-lg">
      <h2 className="mb-6 text-xl font-bold text-white flex items-center gap-2">
        <span className="text-cyan-400">🎥</span> Visual Animation & Data Flow
      </h2>
      <div id="animation-panel" className="space-y-6 min-h-96">{renderTransformationFlow()}</div>

      {/* Mobile-only steps below animation for better flow */}
      <div className="mt-6 block lg:hidden">
        <StepsPanel />
      </div>

      {/* Embedded Console under animation */}
      <div className="mt-6">
        <ConsolePanel embedded heightClass="h-40" />
      </div>

      {/* Legend */}
      <div className="mt-8 grid grid-cols-2 gap-4 border-t border-gray-700 pt-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"></div>
          <span className="text-sm text-gray-300">JS Object</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50"></div>
          <span className="text-sm text-gray-300">JSON String</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50"></div>
          <span className="text-sm text-gray-300">Buffer/Bytes</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-green-500 shadow-lg shadow-green-500/50"></div>
          <span className="text-sm text-gray-300">Backend Object</span>
        </div>
      </div>
    </div>
  );
}
