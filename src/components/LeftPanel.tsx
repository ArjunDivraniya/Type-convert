'use client';

import { useState } from 'react';
import { useDataTransformation } from '@/context/DataTransformationContext';
import CodePanel from './CodePanel';
import { STEPS } from './stepsData';

interface LeftPanelProps {
  speed: string;
  autoPlay: boolean;
}

export default function LeftPanel({ speed, autoPlay }: LeftPanelProps) {
  const { transformData, reset, currentStep } = useDataTransformation();
  const [formData, setFormData] = useState({
    name: 'Arjun',
    email: 'arjun@gmail.com',
    age: '21',
  });
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnimating(true);
    
    // On mobile, scroll to animation after a brief delay to let animation start
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setTimeout(() => {
        const el = document.getElementById('animation-panel');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
    
    await transformData({
      name: formData.name,
      email: formData.email,
      age: parseInt(formData.age) || 0,
    });
    setIsAnimating(false);
  };

  const handleReset = () => {
    reset();
    setFormData({
      name: 'Arjun',
      email: 'arjun@gmail.com',
      age: '21',
    });
  };

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <div className="rounded-lg border border-gray-700 bg-gray-800 p-6 shadow-lg">
        <h2 className="mb-6 text-xl font-bold text-white flex items-center gap-2">
          <span className="text-blue-400">📝</span> User Input
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg bg-gray-700 hover:bg-gray-650 px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-700 transition-all"
              disabled={isAnimating}
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-lg bg-gray-700 hover:bg-gray-650 px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-700 transition-all"
              disabled={isAnimating}
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Age</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className="w-full rounded-lg bg-gray-700 hover:bg-gray-650 px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-700 transition-all"
              disabled={isAnimating}
              placeholder="Enter your age"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={isAnimating}
              className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-2.5 font-semibold text-white hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
            >
              {isAnimating ? '⏳ Processing...' : '🚀 Send Data'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={isAnimating}
              className="rounded-lg bg-gray-700 hover:bg-gray-600 px-6 py-2.5 font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              ↻ Reset
            </button>
          </div>
        </form>
      </div>

      {/* Steps (hidden on mobile; shown on desktop) */}
      <div className="space-y-3 hidden lg:block">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-purple-400">⚙️</span> Transformation Steps
        </h2>
        {STEPS.map((step, index) => (
          <CodePanel
            key={index}
            step={step}
            isActive={currentStep === index}
            isCompleted={index < currentStep}
            stepNumber={index + 1}
          />
        ))}
      </div>
    </div>
  );
}
