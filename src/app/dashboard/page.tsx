// src/app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../../components/AuthContext';
import { getCompletedLessons, getCourseById, getLessonById, UserProgress } from '../../lib/firestoreService';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [completedLessons, setCompletedLessons] = useState<UserProgress[]>([]);
  const [lessonDetails, setLessonDetails] = useState<any>({}); // Store fetched lesson/course details
  const [loadingProgress, setLoadingProgress] = useState(true);

  useEffect(() => {
    async function fetchProgress() {
      if (user?.uid) {
        setLoadingProgress(true);
        const progress = await getCompletedLessons(user.uid);
        setCompletedLessons(progress);

        const details: { [key: string]: { lesson: any; course: any } } = {};
        for (const item of progress) {
          const lesson = await getLessonById(item.courseId, item.lessonId);
          const course = await getCourseById(item.courseId);
          if (lesson && course) {
            details[`${item.courseId}-${item.lessonId}`] = { lesson, course };
          }
        }
        setLessonDetails(details);
        setLoadingProgress(false);
      } else if (!authLoading) {
        setLoadingProgress(false);
      }
    }
    fetchProgress();
  }, [user, authLoading]);

  if (authLoading || loadingProgress) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-red-600">Please log in to view your dashboard.</p>
        <Link href="/login" className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Login</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">{user.displayName || user.email}'s Dashboard</h1>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Completed Lessons</h2>
        {completedLessons.length === 0 ? (
          <p className="text-gray-600">You haven't completed any lessons yet. Start learning!</p>
        ) : (
          <ul className="space-y-4">
            {completedLessons.map((item) => {
              const detailKey = `${item.courseId}-${item.lessonId}`;
              const { lesson, course } = lessonDetails[detailKey] || { lesson: null, course: null };
              return ( 
                <li key={detailKey} className="border-b pb-4 last:border-b-0">
                  <Link href={`/courses/${item.courseId}/lessons/${item.lessonId}`} className="block hover:bg-gray-50 p-3 rounded-md transition-colors">
                    <p className="text-lg font-semibold text-blue-700">{lesson?.title || 'Loading Lesson...'} <span className="text-sm text-gray-500">({course?.name || 'Loading Course...'})</span></p>
                    <p className="text-gray-600 text-sm">Completed on: {item.completedAt.toDate().toLocaleDateString()}</p>
                    {item.score !== undefined && item.score !== null && (
                      <p className="text-gray-600 text-sm">Score: {item.score} / Total Questions (needs to be fetched)</p> // TODO: Fetch total questions for accurate score
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Future sections for courses in progress, recommendations, etc. */}

      <div className="mt-10 p-6 bg-gray-50 rounded-lg border border-gray-200 text-center">
        <Link href="/courses" className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-300 text-lg font-semibold">
          Explore More Courses
        </Link>
      </div>
    </div>
  );
}
