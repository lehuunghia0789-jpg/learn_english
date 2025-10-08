// src/app/admin/courses/[courseId]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getCourseById, updateCourse, deleteCourse, getLessonsByCourseId } from '../../../../lib/firestoreService';

interface Course {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
}

interface AdminCourseDetailsPageProps {
  params: { courseId: string };
}

export default function AdminCourseDetailsPage({ params }: AdminCourseDetailsPageProps) {
  const { courseId } = params;
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const fetchCourse = async () => {
    setLoading(true);
    const fetchedCourse = await getCourseById(courseId);
    if (fetchedCourse) {
      setCourse(fetchedCourse);
      setName(fetchedCourse.name);
      setDescription(fetchedCourse.description);
      setImageUrl(fetchedCourse.imageUrl || '');
    }
    setLoading(false);
  };

  const handleUpdateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() === '' || description.trim() === '') {
      alert('Course name and description cannot be empty.');
      return;
    }
    try {
      await updateCourse(courseId, {
        name,
        description,
        imageUrl: imageUrl || undefined,
      });
      alert('Course updated successfully!');
      fetchCourse(); // Re-fetch to show latest data
    } catch (error) {
      console.error('Error updating course:', error);
      alert('Failed to update course.');
    }
  };

  const handleDeleteCourse = async () => {
    if (confirm('Are you sure you want to delete this course and all its associated lessons, questions, and vocabulary?')) {
      try {
        // Before deleting the course, you might want to delete all associated lessons, questions, and vocabulary.
        // This would require fetching all lessons and then iterating through them to delete subcollections.
        // For simplicity, this example only deletes the course document itself.
        // A more robust solution would involve Firebase Cloud Functions for cascading deletes.

        // Example of how you might start to delete associated data (more complex in full implementation):
        const lessons = await getLessonsByCourseId(courseId);
        for (const lesson of lessons) {
            // In a real app, delete questions and vocabulary for each lesson here.
            // await deleteLesson(courseId, lesson.id); // This would also need to handle nested deletes
        }

        await deleteCourse(courseId);
        alert('Course deleted successfully!');
        router.push('/admin/courses');
      } catch (error) {
        console.error('Error deleting course:', error);
        alert('Failed to delete course.');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-xl text-gray-700">Loading course details...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div>
        <p className="text-xl text-red-600">Course not found.</p>
        <Link href="/admin/courses" className="text-blue-600 hover:underline">Back to Course List</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Edit Course: {course.name}</h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Course Details</h2>
        <form onSubmit={handleUpdateCourse} className="space-y-4">
          <div>
            <label htmlFor="courseName" className="block text-sm font-medium text-gray-700">Course Name</label>
            <input
              type="text"
              id="courseName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              required
            />
          </div>
          <div>
            <label htmlFor="courseDescription" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              id="courseDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              required
            ></textarea>
          </div>
          <div>
            <label htmlFor="courseImageUrl" className="block text-sm font-medium text-gray-700">Image URL (Optional)</label>
            <input
              type="text"
              id="courseImageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div className="flex space-x-4">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              Update Course
            </button>
            <button
              type="button"
              onClick={handleDeleteCourse}
              className="px-4 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors duration-200"
            >
              Delete Course
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8">
        <Link href={`/admin/courses/${courseId}/lessons`} className="px-4 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors duration-200">
          Manage Lessons for this Course
        </Link>
      </div>

      <div className="mt-8">
        <Link href="/admin/courses" className="text-blue-600 hover:underline">
          Back to All Courses
        </Link>
      </div>
    </div>
  );
}
