// src/components/MultipleChoiceQuestion.tsx
'use client';

import { useState } from 'react';
import { MultipleChoiceQuestion } from '../lib/firestoreService';

interface MultipleChoiceQuestionProps {
  question: MultipleChoiceQuestion;
  onAnswer: (isCorrect: boolean) => void;
}

export default function MultipleChoiceQuestionComponent({ question, onAnswer }: MultipleChoiceQuestionProps) {
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedAnswerIndex !== null) {
      const isCorrect = selectedAnswerIndex === question.correctAnswerIndex;
      onAnswer(isCorrect);
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelectedAnswerIndex(null);
    setIsSubmitted(false);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6 border border-gray-200">
      <p className="text-lg font-semibold mb-4 text-gray-800">{question.questionText}</p>
      <div className="space-y-3">
        {question.choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => setSelectedAnswerIndex(index)}
            disabled={isSubmitted}
            className={`w-full text-left p-3 rounded-md border transition-all duration-200
              ${selectedAnswerIndex === index ? 'bg-blue-100 border-blue-500' : 'bg-gray-50 border-gray-300 hover:bg-gray-100'}
              ${isSubmitted && index === question.correctAnswerIndex ? 'bg-green-100 border-green-500 font-bold' : ''}
              ${isSubmitted && selectedAnswerIndex === index && selectedAnswerIndex !== question.correctAnswerIndex ? 'bg-red-100 border-red-500' : ''}
              ${isSubmitted ? 'cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {choice.text}
          </button>
        ))}
      </div>
      <div className="mt-6 flex justify-between">
        {!isSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={selectedAnswerIndex === null}
            className={`px-5 py-2 rounded-lg text-white font-medium transition-colors duration-300
              ${selectedAnswerIndex !== null ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}
            `}
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="px-5 py-2 rounded-lg bg-gray-600 text-white font-medium hover:bg-gray-700 transition-colors duration-300"
          >
            Try Again
          </button>
        )}
        {isSubmitted && selectedAnswerIndex === question.correctAnswerIndex && (
          <span className="text-green-600 font-semibold flex items-center">Correct!</span>
        )}
        {isSubmitted && selectedAnswerIndex !== null && selectedAnswerIndex !== question.correctAnswerIndex && (
          <span className="text-red-600 font-semibold flex items-center">Incorrect. The correct answer was: {question.choices[question.correctAnswerIndex].text}</span>
        )}
      </div>
    </div>
  );
}
