// src/app/admin/courses/[courseId]/lessons/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCourseById, getLessonsByCourseId, deleteLesson } from '../../../../lib/firestoreService';
import { useAuth } from '../../../../components/AuthContext';
import { useRouter } from 'next/navigation';

interface AdminLessonsPageProps {
  params: { courseId: string };
}

export default function AdminLessonsPage({ params }: AdminLessonsPageProps) {
  const { courseId } = params;
  const [courseName, setCourseName] = useState('');
  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'admin@example.com')) {
      alert('Access Denied: Admins only!');
      router.push('/login');
      return;
    }

    async function fetchLessons() {
      setLoading(true);
      const course = await getCourseById(courseId);
      if (course) {
        setCourseName(course.name);
        const fetchedLessons = await getLessonsByCourseId(courseId);
        setLessons(fetchedLessons);
      } else {
        alert('Course not found!');
        router.push('/admin/courses');
      }
      setLoading(false);
    }
    if (user?.email === 'admin@example.com') {
      fetchLessons();
    }
  }, [courseId, user, authLoading, router]);

  const handleDelete = async (lessonId: string) => {
    if (confirm('Are you sure you want to delete this lesson and all its associated questions and vocabulary?')) {
      try {
        await deleteLesson(courseId, lessonId);
        setLessons(lessons.filter(lesson => lesson.id !== lessonId));
        alert('Lesson deleted successfully!');
      } catch (error) {
        console.error("Error deleting lesson:", error);
        alert('Failed to delete lesson.');
      }
    }
  };

  if (authLoading || loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading lessons...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Manage Lessons for "{courseName}"</h1>

      <div className="flex justify-between items-center mb-6">
        <Link href="/admin/courses" className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">
          &larr; Back to Courses
        </Link>
        <Link href={`/admin/courses/${courseId}/lessons/add`} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
          Add New Lesson
        </Link>
      </div>

      {lessons.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No lessons found for this course. Add a new lesson to get started!</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Lesson Title</th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Content Preview</th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((lesson) => (
                <tr key={lesson.id}>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{lesson.title}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{lesson.content.substring(0, 100)}...</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <div className="flex space-x-3">
                      <Link href={`/admin/courses/${courseId}/lessons/${lesson.id}/questions`} className="text-purple-600 hover:text-purple-900">Questions</Link>
                      <Link href={`/admin/courses/${courseId}/lessons/${lesson.id}/vocabulary`} className="text-teal-600 hover:text-teal-900">Vocabulary</Link>
                      <Link href={`/admin/courses/${courseId}/lessons/edit/${lesson.id}`} className="text-indigo-600 hover:text-indigo-900">Edit</Link>
                      <button
                        onClick={() => handleDelete(lesson.id)}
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
