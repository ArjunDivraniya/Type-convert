'use client';

import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodePanelProps {
  step: {
    title: string;
    code: string;
    explanation: string;
    keyPoint: string;
  };
  isActive: boolean;
  isCompleted: boolean;
  stepNumber: number;
}

export default function CodePanel({ step, isActive, isCompleted, stepNumber }: CodePanelProps) {
  return (
    <div
      className={`rounded-lg border-2 transition-all duration-300 ${
        isActive
          ? 'border-blue-500 bg-gray-800 shadow-lg shadow-blue-500/30'
          : isCompleted
            ? 'border-green-500/50 bg-gray-800/40'
            : 'border-gray-700 bg-gray-800/20 hover:bg-gray-800/40 hover:border-gray-600'
      }`}
    >
      {/* Header */}
      <div className="border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-lg font-bold text-white text-sm ${
                isCompleted
                  ? 'bg-green-600 shadow-lg shadow-green-600/30'
                  : isActive
                    ? 'bg-blue-600 shadow-lg shadow-blue-600/30'
                    : 'bg-gray-600'
              }`}
            >
              {stepNumber}
            </div>
            <h3 className="text-base lg:text-lg font-semibold text-white">{step.title}</h3>
          </div>
          {isCompleted && <span className="text-green-400 font-semibold text-sm">✓ Done</span>}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-6">
        {/* Code */}
        <div className="rounded-lg bg-black/60 overflow-hidden border border-gray-800">
          <SyntaxHighlighter language="javascript" style={atomDark} className="!m-0 !p-4 text-sm">
            {step.code}
          </SyntaxHighlighter>
        </div>

        {/* Explanation */}
        <div className="rounded-lg bg-gray-700/40 p-4 border border-gray-700/50">
          <p className="text-sm leading-relaxed text-gray-300">{step.explanation}</p>
        </div>

        {/* Key Point */}
        <div className="rounded-lg border-l-4 border-yellow-500 bg-yellow-500/15 px-4 py-3.5 border border-yellow-500/30">
          <p className="text-sm font-semibold text-yellow-300/90">{step.keyPoint}</p>
        </div>
      </div>
    </div>
  );
}
