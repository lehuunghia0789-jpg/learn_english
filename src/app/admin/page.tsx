// src/app/admin/page.tsx
'use client';

import Link from 'next/link';
import { useAuth } from '../../components/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminDashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Basic admin check - in a real app, this would involve roles/claims
  useEffect(() => {
    if (!loading && (!user || user.email !== 'admin@example.com')) { // Replace with actual admin email or role check
      alert('Access Denied: Admins only!');
      router.push('/login'); // Redirect to login if not admin
    }
  }, [user, loading, router]);

  if (loading || !user || user.email !== 'admin@example.com') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading admin panel or redirecting...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-10 text-center text-gray-800">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Link href="/admin/courses" className="block">
          <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 text-center">
            <h2 className="text-2xl font-semibold mb-3 text-blue-700">Manage Courses</h2>
            <p className="text-gray-600">Add, edit, and delete courses.</p>
          </div>
        </Link>

        {/* Add more admin sections here as needed */}

        <Link href="#" className="block opacity-50 cursor-not-allowed">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h2 className="text-2xl font-semibold mb-3 text-gray-700">Manage Users (Coming Soon)</h2>
            <p className="text-gray-500">View and manage user accounts.</p>
          </div>
        </Link>

        <Link href="#" className="block opacity-50 cursor-not-allowed">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h2 className="text-2xl font-semibold mb-3 text-gray-700">View Analytics (Coming Soon)</h2>
            <p className="text-gray-500">Monitor platform performance and user engagement.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
