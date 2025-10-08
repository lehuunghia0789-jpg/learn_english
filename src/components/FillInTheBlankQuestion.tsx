// src/components/FillInTheBlankQuestion.tsx
'use client';

import { useState } from 'react';
import { FillInTheBlankQuestion } from '../lib/firestoreService';

interface FillInTheBlankQuestionProps {
  question: FillInTheBlankQuestion;
  onAnswer: (isCorrect: boolean) => void;
}

export default function FillInTheBlankQuestionComponent({ question, onAnswer }: FillInTheBlankQuestionProps) {
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleSubmit = () => {
    const correct = userAnswer.trim().toLowerCase() === question.correctAnswer.toLowerCase();
    setIsCorrect(correct);
    onAnswer(correct);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setUserAnswer('');
    setIsSubmitted(false);
    setIsCorrect(null);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6 border border-gray-200">
      <p className="text-lg font-semibold mb-4 text-gray-800">{question.questionText}</p>
      <input
        type="text"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        disabled={isSubmitted}
        placeholder="Type your answer here..."
        className={`w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1
          ${isSubmitted && isCorrect ? 'border-green-500 focus:ring-green-500' : ''}
          ${isSubmitted && isCorrect === false ? 'border-red-500 focus:ring-red-500' : ''}
          ${!isSubmitted ? 'border-gray-300 focus:ring-blue-600' : ''}
        `}
      />
      <div className="mt-6 flex justify-between">
        {!isSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={userAnswer.trim() === ''}
            className={`px-5 py-2 rounded-lg text-white font-medium transition-colors duration-300
              ${userAnswer.trim() !== '' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}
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
        {isSubmitted && isCorrect && (
          <span className="text-green-600 font-semibold flex items-center">Correct!</span>
        )}
        {isSubmitted && isCorrect === false && (
          <span className="text-red-600 font-semibold flex items-center">Incorrect. The correct answer was: {question.correctAnswer}</span>
        )}
      </div>
    </div>
  );
}
