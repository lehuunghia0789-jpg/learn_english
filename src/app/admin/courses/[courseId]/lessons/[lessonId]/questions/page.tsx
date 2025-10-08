// src/app/admin/courses/[courseId]/lessons/[lessonId]/questions/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  getCourseById,
  getLessonById,
  getQuestionsByLessonId,
  deleteQuestion,
  MultipleChoiceQuestion,
  FillInTheBlankQuestion,
} from '../../../../../../lib/firestoreService';
import { useAuth } from '../../../../../../components/AuthContext';
import { useRouter } from 'next/navigation';

interface AdminQuestionsPageProps {
  params: { courseId: string; lessonId: string };
}

export default function AdminQuestionsPage({ params }: AdminQuestionsPageProps) {
  const { courseId, lessonId } = params;
  const [courseName, setCourseName] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [questions, setQuestions] = useState<
    (MultipleChoiceQuestion | FillInTheBlankQuestion)[]
  >([]);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'admin@example.com')) {
      alert('Access Denied: Admins only!');
      router.push('/login');
      return;
    }

    async function fetchQuestions() {
      setLoading(true);
      const course = await getCourseById(courseId);
      const lesson = await getLessonById(courseId, lessonId);

      if (course && lesson) {
        setCourseName(course.name);
        setLessonTitle(lesson.title);
        const fetchedQuestions = await getQuestionsByLessonId(courseId, lessonId);
        setQuestions(fetchedQuestions);
      } else {
        alert('Course or Lesson not found!');
        router.push(`/admin/courses/${courseId}/lessons`);
      }
      setLoading(false);
    }
    if (user?.email === 'admin@example.com') {
      fetchQuestions();
    }
  }, [courseId, lessonId, user, authLoading, router]);

  const handleDelete = async (questionId: string) => {
    if (confirm('Are you sure you want to delete this question?')) {
      try {
        await deleteQuestion(courseId, lessonId, questionId);
        setQuestions(questions.filter((q) => q.id !== questionId));
        alert('Question deleted successfully!');
      } catch (error) {
        console.error("Error deleting question:", error);
        alert('Failed to delete question.');
      }
    }
  };

  if (authLoading || loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        Manage Questions for "{lessonTitle}" ({courseName})
      </h1>

      <div className="flex justify-between items-center mb-6">
        <Link
          href={`/admin/courses/${courseId}/lessons`}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"
        >
          &larr; Back to Lessons
        </Link>
        <Link
          href={`/admin/courses/${courseId}/lessons/${lessonId}/questions/add`}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
        >
          Add New Question
        </Link>
      </div>

      {questions.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          No questions found for this lesson. Add a new question to get started!
        </p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Question Text
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Correct Answer
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {questions.map((question) => (
                <tr key={question.id}>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">
                      {question.questionText.substring(0, 100)}...
                    </p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{question.type}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">
                      {question.type === 'multiple-choice'
                        ? (question as MultipleChoiceQuestion).choices[
                            (question as MultipleChoiceQuestion).correctAnswerIndex
                          ]?.text
                        : (question as FillInTheBlankQuestion).correctAnswer}
                    </p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <div className="flex space-x-3">
                      <Link
                        href={`/admin/courses/${courseId}/lessons/${lessonId}/questions/edit/${question.id}`}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(question.id)}
                        className="text-red-600 hover:text-red-900 focus:outline-none"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
