// src/app/courses/page.tsx
import Link from 'next/link';
import { getCourses } from '../../lib/firestoreService';

interface Course {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Our Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.length === 0 ? (
          <p className="col-span-full text-center text-gray-600">No courses available yet. Please check back later!</p>
        ) : (
          courses.map((course: Course) => (
            <Link href={`/courses/${course.id}`} key={course.id} className="block">
              <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                {course.imageUrl && (
                  <img
                    src={course.imageUrl}
                    alt={course.name}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-2 text-gray-800">{course.name}</h2>
                  <p className="text-gray-600 text-base">{course.description}</p>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
