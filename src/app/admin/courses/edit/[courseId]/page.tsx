// src/app/admin/courses/edit/[courseId]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCourseById, updateCourse } from '../../../../lib/firestoreService';
import { useAuth } from '../../../../components/AuthContext';
import Link from 'next/link';

interface EditCoursePageProps {
  params: { courseId: string };
}

export default function EditCoursePage({ params }: EditCoursePageProps) {
  const { courseId } = params;
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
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

    async function fetchCourse() {
      if (courseId) {
        const course = await getCourseById(courseId);
        if (course) {
          setName(course.name);
          setDescription(course.description);
          setImageUrl(course.imageUrl || '');
        } else {
          setError('Course not found.');
        }
        setLoading(false);
      }
    }
    if (user?.email === 'admin@example.com') {
      fetchCourse();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [courseId, user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await updateCourse(courseId, { name, description, imageUrl });
      alert('Course updated successfully!');
      router.push('/admin/courses');
    } catch (err: any) {
      setError(err.message);
      console.error("Error updating course:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading course details...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Edit Course</h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
        {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Course Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">Description:</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            ></textarea>
          </div>
          <div className="mb-6">
            <label htmlFor="imageUrl" className="block text-gray-700 text-sm font-bold mb-2">Image URL (Optional):</label>
            <input
              type="text"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
              disabled={submitting}
            >
              {submitting ? 'Updating...' : 'Update Course'}
            </button>
            <Link href="/admin/courses" className="inline-block align-baseline font-bold text-sm text-blue-600 hover:text-blue-800">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
