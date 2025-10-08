// src/app/admin/courses/[courseId]/lessons/add/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { addLesson, getCourseById } from '../../../../../lib/firestoreService';
import { useAuth } from '../../../../../components/AuthContext';
import Link from 'next/link';

interface AddLessonPageProps {
  params: { courseId: string };
}

export default function AddLessonPage({ params }: AddLessonPageProps) {
  const { courseId } = params;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [courseName, setCourseName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'admin@example.com')) {
      alert('Access Denied: Admins only!');
      router.push('/login');
      return;
    }

    async function fetchCourseName() {
      const course = await getCourseById(courseId);
      if (course) {
        setCourseName(course.name);
      }
    }
    if (user?.email === 'admin@example.com') {
      fetchCourseName();
    }
  }, [courseId, user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await addLesson(courseId, { title, content, imageUrl, audioUrl });
      alert('Lesson added successfully!');
      router.push(`/admin/courses/${courseId}/lessons`);
    } catch (err: any) {
      setError(err.message);
      console.error("Error adding lesson:", err);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || (!user && !authLoading) || (user && user.email !== 'admin@example.com')) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading or redirecting...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Add New Lesson to "{courseName}"</h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">Lesson Title:</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="content" className="block text-gray-700 text-sm font-bold mb-2">Content:</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            ></textarea>
          </div>
          <div className="mb-4">
            <label htmlFor="imageUrl" className="block text-gray-700 text-sm font-bold mb-2">Image URL (Optional):</label>
            <input
              type="text"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="audioUrl" className="block text-gray-700 text-sm font-bold mb-2">Audio URL (Optional):</label>
            <input
              type="text"
              id="audioUrl"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Lesson'}
            </button>
            <Link href={`/admin/courses/${courseId}/lessons`} className="inline-block align-baseline font-bold text-sm text-blue-600 hover:text-blue-800">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
