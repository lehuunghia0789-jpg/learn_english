// src/app/admin/courses/[courseId]/lessons/[lessonId]/questions/edit/[questionId]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  getQuestionById,
  updateQuestion,
  getCourseById,
  getLessonById,
  MultipleChoiceQuestion,
  FillInTheBlankQuestion,
} from '../../../../../../../lib/firestoreService';
import { useAuth } from '../../../../../../../components/AuthContext';
import Link from 'next/link';

interface EditQuestionPageProps {
  params: { courseId: string; lessonId: string; questionId: string };
}

export default function EditQuestionPage({ params }: EditQuestionPageProps) {
  const { courseId, lessonId, questionId } = params;
  const [questionText, setQuestionText] = useState('');
  const [questionType, setQuestionType] = useState<'multiple-choice' | 'fill-in-the-blank'>('multiple-choice');
  const [choices, setChoices] = useState<string[]>(['', '', '', '']);
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState<number | ''>('');
  const [fillInTheBlankAnswer, setFillInTheBlankAnswer] = useState('');
  const [courseName, setCourseName] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'admin@example.com')) {
      alert('Access Denied: Admins only!');
      router.push('/login');
      return;
    }

    async function fetchQuestionAndContext() {
      if (courseId && lessonId && questionId) {
        const course = await getCourseById(courseId);
        const lesson = await getLessonById(courseId, lessonId);
        if (course) setCourseName(course.name);
        if (lesson) setLessonTitle(lesson.title);

        const question = await getQuestionById(courseId, lessonId, questionId);
        if (question) {
          setQuestionText(question.questionText);
          setQuestionType(question.type);
          if (question.type === 'multiple-choice') {
            const mcq = question as MultipleChoiceQuestion;
            setChoices(mcq.choices.map((c) => c.text));
            setCorrectAnswerIndex(mcq.correctAnswerIndex);
          } else {
            const fitb = question as FillInTheBlankQuestion;
            setFillInTheBlankAnswer(fitb.correctAnswer);
          }
        } else {
          setError('Question not found.');
        }
        setLoading(false);
      }
    }
    if (user?.email === 'admin@example.com') {
      fetchQuestionAndContext();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [courseId, lessonId, questionId, user, authLoading, router]);

  const handleChoiceChange = (index: number, value: string) => {
    const newChoices = [...choices];
    newChoices[index] = value;
    setChoices(newChoices);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    let questionData: any;

    if (questionType === 'multiple-choice') {
      if (correctAnswerIndex === '') {
        setError('Please select a correct answer.');
        setSubmitting(false);
        return;
      }
      questionData = {
        questionText,
        type: questionType,
        choices: choices.map(choice => ({ text: choice })),
        correctAnswerIndex: Number(correctAnswerIndex),
      };
    } else {
      if (fillInTheBlankAnswer.trim() === '') {
        setError('Please enter the correct answer for fill-in-the-blank.');
        setSubmitting(false);
        return;
      }
      questionData = {
        questionText,
        type: questionType,
        correctAnswer: fillInTheBlankAnswer.trim(),
      };
    }

    try {
      await updateQuestion(courseId, lessonId, questionId, questionData);
      alert('Question updated successfully!');
      router.push(`/admin/courses/${courseId}/lessons/${lessonId}/questions`);
    } catch (err: any) {
      setError(err.message);
      console.error("Error updating question:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading question details...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        Edit Question for "{lessonTitle}" ({courseName})
      </h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
        {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="questionText" className="block text-gray-700 text-sm font-bold mb-2">
              Question Text:
            </label>
            <textarea
              id="questionText"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              rows={3}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            ></textarea>
          </div>

          <div className="mb-4">
            <label htmlFor="questionType" className="block text-gray-700 text-sm font-bold mb-2">
              Question Type:
            </label>
            <select
              id="questionType"
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value as 'multiple-choice' | 'fill-in-the-blank')}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              disabled // Type cannot be changed after creation
            >
              <option value="multiple-choice">Multiple Choice</option>
              <option value="fill-in-the-blank">Fill in the Blank</option>
            </select>
          </div>

          {questionType === 'multiple-choice' && (
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Choices:</label>
              {choices.map((choice, index) => (
                <input
                  key={index}
                  type="text"
                  placeholder={`Choice ${index + 1}`}
                  value={choice}
                  onChange={(e) => handleChoiceChange(index, e.target.value)}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
                  required
                />
              ))}
              <label htmlFor="correctAnswerIndex" className="block text-gray-700 text-sm font-bold mb-2 mt-4">
                Correct Answer (Select Choice Number):
              </label>
              <select
                id="correctAnswerIndex"
                value={correctAnswerIndex}
                onChange={(e) => setCorrectAnswerIndex(Number(e.target.value))}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              >
                <option value="">Select correct choice</option>
                {choices.map((_, index) => (
                  <option key={index} value={index}>
                    Choice {index + 1}
                  </option>
                ))}
              </select>
            </div>
          )}

          {questionType === 'fill-in-the-blank' && (
            <div className="mb-4">
              <label htmlFor="fillInTheBlankAnswer" className="block text-gray-700 text-sm font-bold mb-2">
                Correct Answer:
              </label>
              <input
                type="text"
                id="fillInTheBlankAnswer"
                value={fillInTheBlankAnswer}
                onChange={(e) => setFillInTheBlankAnswer(e.target.value)}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>
          )}

          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
              disabled={submitting}
            >
              {submitting ? 'Updating...' : 'Update Question'}
            </button>
            <Link
              href={`/admin/courses/${courseId}/lessons/${lessonId}/questions`}
              className="inline-block align-baseline font-bold text-sm text-blue-600 hover:text-blue-800"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
