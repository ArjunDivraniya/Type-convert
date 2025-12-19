'use client';

import { useState } from 'react';
import { useDataTransformation } from '@/context/DataTransformationContext';
import CodePanel from './CodePanel';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const STEPS = [
  {
    title: 'Step 1: Create Object',
    code: `const user = {
  name: "Arjun",
  email: "arjun@gmail.com",
  age: 21
};`,
    explanation: 'A JavaScript object is created in memory. Objects contain key-value pairs and cannot be sent directly over the network.',
    keyPoint: '❌ Objects cannot be transmitted over HTTP',
  },
  {
    title: 'Step 2: Object → JSON String',
    code: `const jsonString = JSON.stringify(user);
console.log(jsonString);
// "{"name":"Arjun","email":"arjun@gmail.com","age":21}"`,
    explanation: 'JSON.stringify() converts the object to a text string. JSON is language-independent and network-safe.',
    keyPoint: '✅ JSON is platform-independent format',
  },
  {
    title: 'Step 3: String → Buffer (Bytes)',
    code: `const buffer = new TextEncoder().encode(jsonString);
console.log(buffer);
// Uint8Array [123, 34, 110, 97, 109, 101, ...]`,
    explanation: 'The string is converted to bytes. Networks only understand binary data. Each character becomes one or more bytes.',
    keyPoint: '✅ Network transmits bytes only',
  },
  {
    title: 'Step 4: Network Transfer',
    code: `// Simulated network pipeline
fetch('/api/data', {
  method: 'POST',
  body: JSON.stringify(user),
  headers: { 'Content-Type': 'application/json' }
});`,
    explanation: 'The bytes travel through the internet from frontend server to backend server through the network pipeline.',
    keyPoint: '🌐 Data travels as bytes over HTTP',
  },
  {
    title: 'Step 5: Buffer → String (Backend)',
    code: `const receivedString = new TextDecoder().decode(buffer);
console.log(receivedString);
// "{"name":"Arjun","email":"arjun@gmail.com","age":21}"`,
    explanation: 'The backend receives bytes and converts them back to a string using TextDecoder.',
    keyPoint: '✅ Backend reverses encoding',
  },
  {
    title: 'Step 6: String → Object',
    code: `const receivedObject = JSON.parse(receivedString);
console.log(receivedObject);
// { name: "Arjun", email: "arjun@gmail.com", age: 21 }`,
    explanation: 'JSON.parse() reconstructs the original object from the string. The backend can now work with the data as an object.',
    keyPoint: '✅ Object restored on backend',
  },
];

interface LeftPanelProps {
  speed: string;
  autoPlay: boolean;
}

export default function LeftPanel({ speed, autoPlay }: LeftPanelProps) {
  const { transformData, reset } = useDataTransformation();
  const [formData, setFormData] = useState({
    name: 'Arjun',
    email: 'arjun@gmail.com',
    age: '21',
  });
  const [activeStep, setActiveStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnimating(true);
    setActiveStep(0);
    await transformData({
      name: formData.name,
      email: formData.email,
      age: parseInt(formData.age) || 0,
    });
    setIsAnimating(false);
  };

  const handleReset = () => {
    reset();
    setActiveStep(0);
    setFormData({
      name: 'Arjun',
      email: 'arjun@gmail.com',
      age: '21',
    });
  };

  return (
    <div className="space-y-4">
      {/* Input Form */}
      <div className="rounded-lg border border-gray-700 bg-gray-800 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">User Input</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="mt-1 w-full rounded bg-gray-700 px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isAnimating}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="mt-1 w-full rounded bg-gray-700 px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isAnimating}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Age</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className="mt-1 w-full rounded bg-gray-700 px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isAnimating}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isAnimating}
              className="flex-1 rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {isAnimating ? 'Processing...' : 'Send Data'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={isAnimating}
              className="rounded bg-gray-700 px-4 py-2 font-medium text-white hover:bg-gray-600 disabled:opacity-50"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Steps */}
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-white">Transformation Steps</h2>
        {STEPS.map((step, index) => (
          <CodePanel
            key={index}
            step={step}
            isActive={activeStep === index}
            isCompleted={index < activeStep}
            stepNumber={index + 1}
          />
        ))}
      </div>
    </div>
  );
}
