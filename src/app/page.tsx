import Link from 'next/link';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gray-800">
              <Link href="/">EngMastery</Link>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/courses" className="text-gray-600 hover:text-gray-900">
                Courses
              </Link>
              <Link href="/features" className="text-gray-600 hover:text-gray-900">
                Features
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-900">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-600 hover:text-gray-900">
                Sign In
              </Link>
              <Link
                href="/signup"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            Learn English Your Way
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            Join EngMastery to improve your English skills with personalized lessons and interactive exercises.
          </p>
          <div className="mt-8">
            <Link
              href="/signup"
              className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center">
            Featured Courses
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Course Card 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  Basic Grammar
                </h3>
                <p className="mt-2 text-gray-600">
                  Master the fundamentals of English grammar with our comprehensive course.
                </p>
                <div className="mt-4">
                  <Link
                    href="/courses/basic-grammar"
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
            {/* Course Card 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  IELTS Vocabulary
                </h3>
                <p className="mt-2 text-gray-600">
                  Boost your IELTS score with our targeted vocabulary lessons.
                </p>
                <div className="mt-4">
                  <Link
                    href="/courses/ielts-vocabulary"
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
            {/* Course Card 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  Business Communication
                </h3>
                <p className="mt-2 text-gray-600">
                  Enhance your professional communication skills for the workplace.
                </p>
                <div className="mt-4">
                  <Link
                    href="/courses/business-communication"
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center">
            Why Choose EngMastery?
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-800">
                Interactive Learning
              </h3>
              <p className="mt-2 text-gray-600">
                Engage with our interactive quizzes and exercises to reinforce your learning.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-800">
                Progress Tracking
              </h3>
              <p className="mt-2 text-gray-600">
                Monitor your progress and stay motivated with our personalized dashboard.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-800">
                Expert Content
              </h3>
              <p className="mt-2 text-gray-600">
                Learn from our comprehensive curriculum designed by language experts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center">
            What Our Users Say
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">
                "EngMastery has been a game-changer for my English learning journey. The interactive lessons and progress tracking have kept me motivated and engaged."
              </p>
              <p className="mt-4 font-semibold text-gray-800">
                - Sarah L.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">
                "The courses are well-structured and easy to follow. I've seen a significant improvement in my grammar and vocabulary since I started using the platform."
              </p>
              <p className="mt-4 font-semibold text-gray-800">
                - Michael C.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">
                "I love the flexibility of learning at my own pace. The platform is user-friendly and has a great selection of courses to choose from."
              </p>
              <p className="mt-4 font-semibold text-gray-800">
                - Emily R.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <p className="text-gray-600">
              &copy; {new Date().getFullYear()} EngMastery. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/about" className="text-gray-600 hover:text-gray-900">
                About Us
              </Link>
              <Link href="/privacy" className="text-gray-600 hover:text-gray-900">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-600 hover:text-gray-900">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
