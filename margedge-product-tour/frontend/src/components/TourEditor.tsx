'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Step {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  order: number;
}

interface TourEditorProps {
  initialSteps?: Step[];
  onSave: (steps: Step[]) => void;
}

export default function TourEditor({ initialSteps = [], onSave }: TourEditorProps) {
  const [steps, setSteps] = useState<Step[]>(initialSteps);
  const [currentStep, setCurrentStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addStep = () => {
    const newStep: Step = {
      id: Date.now().toString(),
      title: `Step ${steps.length + 1}`,
      description: '',
      order: steps.length,
    };
    setSteps([...steps, newStep]);
    setCurrentStep(steps.length);
  };

  const updateStep = (index: number, field: keyof Step, value: string) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setSteps(newSteps);
  };

  const removeStep = (index: number) => {
    const newSteps = steps.filter((_, i) => i !== index);
    setSteps(newSteps);
    if (currentStep >= index) {
      setCurrentStep(Math.max(0, currentStep - 1));
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real app, you would upload to a server and get a URL
      const reader = new FileReader();
      reader.onload = (e) => {
        updateStep(index, 'imageUrl', e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startScreenRecording = async () => {
    try {
      // Screen recording implementation would go here
      // This is a complex feature that requires additional setup
      alert('Screen recording feature would be implemented here');
    } catch (error) {
      console.error('Error starting screen recording:', error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Tour Steps</h2>
        <button
          onClick={addStep}
          className="w-full bg-indigo-600 text-white py-2 rounded-md mb-4 hover:bg-indigo-700"
          aria-label="Add new step"
        >
          Add Step
        </button>
        <button
          onClick={startScreenRecording}
          className="w-full bg-green-600 text-white py-2 rounded-md mb-4 hover:bg-green-700"
          aria-label="Record screen"
        >
          Record Screen
        </button>
        <div className="space-y-2">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`p-2 rounded cursor-pointer ${currentStep === index ? 'bg-indigo-100' : 'hover:bg-gray-100'}`}
              onClick={() => setCurrentStep(index)}
              role="button"
              tabIndex={0}
              aria-label={`Edit step ${index + 1}: ${step.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setCurrentStep(index);
                }
              }}
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">{step.title}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeStep(index);
                  }}
                  className="text-red-500 hover:text-red-700"
                  aria-label={`Remove step ${index + 1}`}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => onSave(steps)}
          className="w-full bg-green-600 text-white py-2 rounded-md mt-4 hover:bg-green-700"
          aria-label="Save tour"
        >
          Save Tour
        </button>
      </div>

      {/* Main Editor */}
      <div className="flex-1 p-6 overflow-y-auto">
        <AnimatePresence mode="wait">
          {steps.length > 0 && currentStep < steps.length ? (
            <motion.div
              key={steps[currentStep].id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-lg shadow p-6"
            >
              <div className="mb-4">
                <label htmlFor="step-title" className="block text-sm font-medium text-gray-700 mb-1">
                  Step Title
                </label>
                <input
                  id="step-title"
                  type="text"
                  value={steps[currentStep].title}
                  onChange={(e) => updateStep(currentStep, 'title', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  aria-required="true"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="step-description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="step-description"
                  value={steps[currentStep].description}
                  onChange={(e) => updateStep(currentStep, 'description', e.target.value)}
                  rows={4}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  aria-required="true"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={(e) => handleImageUpload(e, currentStep)}
                  accept="image/*"
                  className="hidden"
                  id="step-image-upload"
                  aria-label="Upload step image"
                />
                {steps[currentStep].imageUrl ? (
                  <div className="relative">
                    <img
                      src={steps[currentStep].imageUrl}
                      alt={`Preview for step ${currentStep + 1}`}
                      className="w-full h-48 object-contain border rounded-md"
                    />
                    <button
                      onClick={() => updateStep(currentStep, 'imageUrl', '')}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                      aria-label="Remove image"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-48 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center text-gray-500 hover:border-indigo-500 hover:text-indigo-500"
                    aria-label="Upload step image"
                  >
                    Click to upload image
                  </button>
                )}
              </div>

              <div className="flex justify-between mt-6">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md disabled:opacity-50 hover:bg-gray-400"
                  aria-label="Previous step"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                  disabled={currentStep === steps.length - 1}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md disabled:opacity-50 hover:bg-indigo-700"
                  aria-label="Next step"
                >
                  Next
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No steps yet</h3>
                <p className="text-gray-500 mb-4">Add your first step to get started</p>
                <button
                  onClick={addStep}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                  aria-label="Add first step"
                >
                  Add First Step
                </button>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}