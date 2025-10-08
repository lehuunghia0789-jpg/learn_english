// src/app/admin/courses/[courseId]/lessons/edit/[lessonId]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getLessonById, updateLesson, getCourseById } from '../../../../../../lib/firestoreService';
import { useAuth } from '../../../../../../components/AuthContext';
import Link from 'next/link';

interface EditLessonPageProps {
  params: { courseId: string; lessonId: string };
}

export default function EditLessonPage({ params }: EditLessonPageProps) {
  const { courseId, lessonId } = params;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [courseName, setCourseName] = useState('');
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

    async function fetchLessonAndCourse() {
      if (courseId && lessonId) {
        const course = await getCourseById(courseId);
        if (course) {
          setCourseName(course.name);
        }

        const lesson = await getLessonById(courseId, lessonId);
        if (lesson) {
          setTitle(lesson.title);
          setContent(lesson.content);
          setImageUrl(lesson.imageUrl || '');
          setAudioUrl(lesson.audioUrl || '');
        } else {
          setError('Lesson not found.');
        }
        setLoading(false);
      }
    }
    if (user?.email === 'admin@example.com') {
      fetchLessonAndCourse();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [courseId, lessonId, user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await updateLesson(courseId, lessonId, { title, content, imageUrl, audioUrl });
      alert('Lesson updated successfully!');
      router.push(`/admin/courses/${courseId}/lessons`);
    } catch (err: any) {
      setError(err.message);
      console.error("Error updating lesson:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading lesson details...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Edit Lesson for "{courseName}"</h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
        {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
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
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
              disabled={submitting}
            >
              {submitting ? 'Updating...' : 'Update Lesson'}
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
