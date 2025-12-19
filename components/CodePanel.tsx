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
      className={`rounded-lg border transition-all ${
        isActive
          ? 'border-blue-500 bg-gray-800 shadow-lg shadow-blue-500/20'
          : isCompleted
            ? 'border-green-500 bg-gray-800/50'
            : 'border-gray-700 bg-gray-800/30 hover:bg-gray-800/50'
      }`}
    >
      {/* Header */}
      <div className="border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded font-bold text-white ${
                isCompleted ? 'bg-green-600' : isActive ? 'bg-blue-600' : 'bg-gray-600'
              }`}
            >
              {stepNumber}
            </div>
            <h3 className="text-lg font-semibold text-white">{step.title}</h3>
          </div>
          {isCompleted && <span className="text-green-400">✓ Complete</span>}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-6">
        {/* Code */}
        <div className="rounded bg-black/50">
          <SyntaxHighlighter language="javascript" style={atomDark} className="!m-0 !p-4">
            {step.code}
          </SyntaxHighlighter>
        </div>

        {/* Explanation */}
        <div className="rounded bg-gray-700/30 p-4">
          <p className="text-sm leading-relaxed text-gray-300">{step.explanation}</p>
        </div>

        {/* Key Point */}
        <div className="rounded border-l-4 border-yellow-500 bg-yellow-500/10 px-4 py-3">
          <p className="text-sm font-semibold text-yellow-300">{step.keyPoint}</p>
        </div>
      </div>
    </div>
  );
}
