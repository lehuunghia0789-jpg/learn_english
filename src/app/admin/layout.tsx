// src/app/admin/layout.tsx
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { useRouter } from 'next/navigation';
import { isAdmin } from '../../lib/admin';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        if (isAdmin(currentUser.email)) {
          setUser(currentUser);
        } else {
          router.push('/'); // Redirect non-admins to home
        }
      } else {
        router.push('/login'); // Redirect unauthenticated users to login
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading admin panel...</p>
      </div>
    );
  }

  if (!user) {
    return null; // Should redirect to login or home
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-gray-800 text-white p-6">
        <h2 className="text-3xl font-bold mb-8">Admin Panel</h2>
        <nav>
          <ul className="space-y-4">
            <li>
              <Link href="/admin" className="block px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-200">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/admin/courses" className="block px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-200">
                Manage Courses
              </Link>
            </li>
            {/* Add more admin navigation links here as needed */}
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
