// src/app/admin/courses/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCourses, deleteCourse } from '../../../lib/firestoreService';
import { Course } from '../../../lib/firestoreService'; // Assuming Course interface is exported
import { useAuth } from '../../../components/AuthContext';
import { useRouter } from 'next/navigation';

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'admin@example.com')) {
      alert('Access Denied: Admins only!');
      router.push('/login');
      return;
    }

    async function fetchCourses() {
      setLoading(true);
      const fetchedCourses = await getCourses();
      setCourses(fetchedCourses);
      setLoading(false);
    }
    if (user?.email === 'admin@example.com') {
        fetchCourses();
    }
  }, [user, authLoading, router]);

  const handleDelete = async (courseId: string) => {
    if (confirm('Are you sure you want to delete this course and all its associated lessons, questions, and vocabulary?')) {
      try {
        await deleteCourse(courseId);
        setCourses(courses.filter(course => course.id !== courseId));
        alert('Course deleted successfully!');
      } catch (error) {
        console.error("Error deleting course:", error);
        alert('Failed to delete course.');
      }
    }
  };

  if (authLoading || loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading courses...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Manage Courses</h1>

      <div className="flex justify-between items-center mb-6">
        <Link href="/admin" className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">
          &larr; Back to Admin Dashboard
        </Link>
        <Link href="/admin/courses/add" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
          Add New Course
        </Link>
      </div>

      {courses.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No courses found. Add a new course to get started!</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Course Name</th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Description</th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.id}>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <div className="flex items-center">
                      {course.imageUrl && <img src={course.imageUrl} alt={course.name} className="w-10 h-10 rounded-full mr-3 object-cover" />}
                      <p className="text-gray-900 whitespace-no-wrap">{course.name}</p>
                    </div>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{course.description.substring(0, 100)}...</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <div className="flex space-x-3">
                      <Link href={`/admin/courses/${course.id}/lessons`} className="text-purple-600 hover:text-purple-900">Lessons</Link>
                      <Link href={`/admin/courses/edit/${course.id}`} className="text-indigo-600 hover:text-indigo-900">Edit</Link>
                      <button
                        onClick={() => handleDelete(course.id)}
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
