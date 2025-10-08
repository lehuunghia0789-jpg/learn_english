// src/app/admin/courses/[courseId]/lessons/[lessonId]/vocabulary/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  getCourseById,
  getLessonById,
  getVocabularyByLessonId,
  deleteVocabularyWord,
  VocabularyWord,
} from '../../../../../../lib/firestoreService';
import { useAuth } from '../../../../../../components/AuthContext';
import { useRouter } from 'next/navigation';

interface AdminVocabularyPageProps {
  params: { courseId: string; lessonId: string };
}

export default function AdminVocabularyPage({ params }: AdminVocabularyPageProps) {
  const { courseId, lessonId } = params;
  const [courseName, setCourseName] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [vocabulary, setVocabulary] = useState<VocabularyWord[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'admin@example.com')) {
      alert('Access Denied: Admins only!');
      router.push('/login');
      return;
    }

    async function fetchVocabulary() {
      setLoading(true);
      const course = await getCourseById(courseId);
      const lesson = await getLessonById(courseId, lessonId);

      if (course && lesson) {
        setCourseName(course.name);
        setLessonTitle(lesson.title);
        const fetchedVocabulary = await getVocabularyByLessonId(courseId, lessonId);
        setVocabulary(fetchedVocabulary);
      } else {
        alert('Course or Lesson not found!');
        router.push(`/admin/courses/${courseId}/lessons`);
      }
      setLoading(false);
    }
    if (user?.email === 'admin@example.com') {
      fetchVocabulary();
    }
  }, [courseId, lessonId, user, authLoading, router]);

  const handleDelete = async (vocabId: string) => {
    if (confirm('Are you sure you want to delete this vocabulary word?')) {
      try {
        await deleteVocabularyWord(courseId, lessonId, vocabId);
        setVocabulary(vocabulary.filter((v) => v.id !== vocabId));
        alert('Vocabulary word deleted successfully!');
      } catch (error) {
        console.error("Error deleting vocabulary word:", error);
        alert('Failed to delete vocabulary word.');
      }
    }
  };

  if (authLoading || loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading vocabulary...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        Manage Vocabulary for "{lessonTitle}" ({courseName})
      </h1>

      <div className="flex justify-between items-center mb-6">
        <Link
          href={`/admin/courses/${courseId}/lessons`}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"
        >
          &larr; Back to Lessons
        </Link>
        <Link
          href={`/admin/courses/${courseId}/lessons/${lessonId}/vocabulary/add`}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
        >
          Add New Word
        </Link>
      </div>

      {vocabulary.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          No vocabulary words found for this lesson. Add a new word to get started!
        </p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Word
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Definition
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Part of Speech
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {vocabulary.map((vocabWord) => (
                <tr key={vocabWord.id}>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{vocabWord.word}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{vocabWord.definition.substring(0, 100)}...</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{vocabWord.partOfSpeech}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <div className="flex space-x-3">
                      <Link
                        href={`/admin/courses/${courseId}/lessons/${lessonId}/vocabulary/edit/${vocabWord.id}`}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(vocabWord.id)}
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
