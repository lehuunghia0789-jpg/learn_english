// src/app/courses/[courseId]/page.tsx
import Link from 'next/link';
import { getCourseById, getLessonsByCourseId } from '../../../lib/firestoreService';

interface CourseDetailsPageProps {
  params: { courseId: string };
}

export default async function CourseDetailsPage({ params }: CourseDetailsPageProps) {
  const { courseId } = params;
  const course = await getCourseById(courseId);
  const lessons = await getLessonsByCourseId(courseId);

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-red-600">Course not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-4 text-center text-gray-800">{course.name}</h1>
      {course.imageUrl && (
        <div className="mb-6 flex justify-center">
          <img
            src={course.imageUrl}
            alt={course.name}
            className="w-full max-w-2xl h-64 object-cover rounded-lg shadow-md"
          />
        </div>
      )}
      <p className="text-lg text-gray-700 mb-8 text-center">{course.description}</p>

      <h2 className="text-3xl font-bold mb-6 text-gray-800">Lessons</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.length === 0 ? (
          <p className="col-span-full text-center text-gray-600">No lessons available for this course yet.</p>
        ) : (
          lessons.map((lesson) => (
            <Link href={`/courses/${courseId}/lessons/${lesson.id}`} key={lesson.id} className="block">
              <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">{lesson.title}</h3>
                  <p className="text-gray-600 text-sm">{lesson.content.substring(0, 100)}...</p> {/* Show a preview of content */}
                </div>
                <button className="mt-4 self-end px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">
                  Start Lesson
                </button>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
