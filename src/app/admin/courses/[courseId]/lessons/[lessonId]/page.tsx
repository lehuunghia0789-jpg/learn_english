// src/app/admin/courses/[courseId]/lessons/[lessonId]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getLessonById, updateLesson, deleteLesson } from '../../../../../lib/firestoreService';

interface Lesson {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  audioUrl?: string;
}

interface AdminLessonDetailsPageProps {
  params: { courseId: string; lessonId: string };
}

export default function AdminLessonDetailsPage({ params }: AdminLessonDetailsPageProps) {
  const { courseId, lessonId } = params;
  const router = useRouter();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [audioUrl, setAudioUrl] = useState('');

  useEffect(() => {
    fetchLesson();
  }, [courseId, lessonId]);

  const fetchLesson = async () => {
    setLoading(true);
    const fetchedLesson = await getLessonById(courseId, lessonId);
    if (fetchedLesson) {
      setLesson(fetchedLesson);
      setTitle(fetchedLesson.title);
      setContent(fetchedLesson.content);
      setImageUrl(fetchedLesson.imageUrl || '');
      setAudioUrl(fetchedLesson.audioUrl || '');
    }
    setLoading(false);
  };

  const handleUpdateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() === '' || content.trim() === '') {
      alert('Lesson title and content cannot be empty.');
      return;
    }
    try {
      await updateLesson(courseId, lessonId, {
        title,
        content,
        imageUrl: imageUrl || undefined,
        audioUrl: audioUrl || undefined,
      });
      alert('Lesson updated successfully!');
      fetchLesson(); // Re-fetch to show latest data
    } catch (error) {
      console.error('Error updating lesson:', error);
      alert('Failed to update lesson.');
    }
  };

  const handleDeleteLesson = async () => {
    if (confirm('Are you sure you want to delete this lesson and all its associated questions and vocabulary?')) {
      try {
        await deleteLesson(courseId, lessonId);
        alert('Lesson deleted successfully!');
        router.push(`/admin/courses/${courseId}/lessons`);
      } catch (error) {
        console.error('Error deleting lesson:', error);
        alert('Failed to delete lesson.');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-xl text-gray-700">Loading lesson details...</p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div>
        <p className="text-xl text-red-600">Lesson not found.</p>
        <Link href={`/admin/courses/${courseId}/lessons`} className="text-blue-600 hover:underline">Back to Lesson List</Link>
      </div>
    );
    
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Edit Lesson: {lesson.title}</h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Lesson Details</h2>
        <form onSubmit={handleUpdateLesson} className="space-y-4">
          <div>
            <label htmlFor="lessonTitle" className="block text-sm font-medium text-gray-700">Lesson Title</label>
            <input
              type="text"
              id="lessonTitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              required
            />
          </div>
          <div>
            <label htmlFor="lessonContent" className="block text-sm font-medium text-gray-700">Content</label>
            <textarea
              id="lessonContent"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              required
            ></textarea>
          </div>
          <div>
            <label htmlFor="lessonImageUrl" className="block text-sm font-medium text-gray-700">Image URL (Optional)</label>
            <input
              type="text"
              id="lessonImageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div>
            <label htmlFor="lessonAudioUrl" className="block text-sm font-medium text-gray-700">Audio URL (Optional)</label>
            <input
              type="text"
              id="lessonAudioUrl"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div className="flex space-x-4">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              Update Lesson
            </button>
            <button
              type="button"
              onClick={handleDeleteLesson}
              className="px-4 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors duration-200"
            >
              Delete Lesson
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8">
        <Link href={`/admin/courses/${courseId}/lessons/${lessonId}/vocabulary`} className="px-4 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors duration-200">
          Manage Vocabulary for this Lesson
        </Link>
      </div>
      <div className="mt-4">
        <Link href={`/admin/courses/${courseId}/lessons/${lessonId}/questions`} className="px-4 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors duration-200">
          Manage Questions for this Lesson
        </Link>
      </div>

      <div className="mt-8">
        <Link href={`/admin/courses/${courseId}/lessons`} className="text-blue-600 hover:underline">
          Back to All Lessons in Course
        </Link>
      </div>
    </div>
  );
}
