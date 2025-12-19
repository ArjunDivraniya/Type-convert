'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export interface Log {
  id: string;
  source: string;
  message: string;
  timestamp: number;
}

export interface TransformationStep {
  id: string;
  title: string;
  code: string;
  output: string;
  explanation: string;
  completed: boolean;
}

interface DataTransformationContextType {
  logs: Log[];
  steps: TransformationStep[];
  currentStep: number;
  userObject: Record<string, any> | null;
  jsonString: string | null;
  buffer: number[] | null;
  addLog: (source: string, message: string) => void;
  clearLogs: () => void;
  setCurrentStep: (step: number) => void;
  transformData: (userData: Record<string, any>) => Promise<void>;
  reset: () => void;
}

const DataTransformationContext = createContext<DataTransformationContextType | undefined>(undefined);

export const DataTransformationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [logs, setLogs] = useState<Log[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [userObject, setUserObject] = useState<Record<string, any> | null>(null);
  const [jsonString, setJsonString] = useState<string | null>(null);
  const [buffer, setBuffer] = useState<number[] | null>(null);

  const addLog = useCallback((source: string, message: string) => {
    setLogs((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        source,
        message,
        timestamp: Date.now(),
      },
    ]);
  }, []);

  const clearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  const transformData = useCallback(async (userData: Record<string, any>) => {
    clearLogs();
    setCurrentStep(0);

    // Step 1: Create Object
    setUserObject(userData);
    addLog('[Frontend]', `Object created: ${JSON.stringify(userData)}`);
    addLog('[Frontend]', `Type: object`);
    addLog('[Frontend]', `Size: ~${JSON.stringify(userData).length} characters`);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Step 2: Object -> String
    const stringified = JSON.stringify(userData);
    setJsonString(stringified);
    setCurrentStep(1);
    addLog('[Frontend]', `Converted to JSON string`);
    addLog('[Frontend]', `Type: string`);
    addLog('[Frontend]', `Length: ${stringified.length} characters`);
    addLog('[Frontend]', `"${stringified}"`);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Step 3: String -> Buffer
    const encoder = new TextEncoder();
    const encodedBuffer = encoder.encode(stringified);
    const bufferArray = Array.from(encodedBuffer);
    setBuffer(bufferArray);
    setCurrentStep(2);
    addLog('[Frontend]', `Converted to Buffer (Uint8Array)`);
    addLog('[Frontend]', `Type: Uint8Array`);
    addLog('[Frontend]', `Bytes: [${bufferArray.slice(0, 10).join(', ')}${bufferArray.length > 10 ? ', ...' : ''}]`);
    addLog('[Frontend]', `Total Size: ${bufferArray.length} bytes`);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Step 4: Network Transfer
    setCurrentStep(3);
    addLog('[Network]', `🌐 Transferring ${bufferArray.length} bytes...`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    addLog('[Network]', `✓ Transfer complete`);

    // Step 5: Backend receives Buffer -> String
    setCurrentStep(4);
    const decoder = new TextDecoder();
    const decodedString = decoder.decode(new Uint8Array(bufferArray));
    addLog('[Backend]', `Received buffer converted to string`);
    addLog('[Backend]', `Type: string`);
    addLog('[Backend]', `Content: "${decodedString}"`);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Step 6: Backend String -> Object
    setCurrentStep(5);
    const parsedObject = JSON.parse(decodedString);
    addLog('[Backend]', `Converted back to object`);
    addLog('[Backend]', `Type: object`);
    addLog('[Backend]', `Data: ${JSON.stringify(parsedObject)}`);
    await new Promise((resolve) => setTimeout(resolve, 500));

    setCurrentStep(6);
    addLog('[Complete]', `✨ Data transformation cycle complete!`);
  }, [addLog, clearLogs]);

  const reset = useCallback(() => {
    clearLogs();
    setCurrentStep(0);
    setUserObject(null);
    setJsonString(null);
    setBuffer(null);
  }, [clearLogs]);

  const value: DataTransformationContextType = {
    logs,
    steps: [],
    currentStep,
    userObject,
    jsonString,
    buffer,
    addLog,
    clearLogs,
    setCurrentStep,
    transformData,
    reset,
  };

  return (
    <DataTransformationContext.Provider value={value}>
      {children}
    </DataTransformationContext.Provider>
  );
};

export const useDataTransformation = () => {
  const context = useContext(DataTransformationContext);
  if (!context) {
    throw new Error('useDataTransformation must be used within DataTransformationProvider');
  }
  return context;
};
