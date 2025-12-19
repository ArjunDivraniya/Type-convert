"use client";

import { useDataTransformation } from '@/context/DataTransformationContext';
import CodePanel from './CodePanel';
import { STEPS } from './stepsData';

export default function StepsPanel() {
  const { currentStep } = useDataTransformation();
  return (
    <div className="space-y-3">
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
        />)
      )}
    </div>
  );
}
