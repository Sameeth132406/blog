"use client";

import { useAuthStore } from '@/store/authStore';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const { user, isAuthenticated, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push('/login');
      } else if (user?.role !== 'admin') {
        router.push('/dashboard');
      }
    }
  }, [isAuthenticated, isLoading, user, router]);

  if (isLoading || user?.role !== 'admin') return <div className="min-h-screen flex items-center justify-center dark:text-white">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">Total Users</h3>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">12</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/30 p-6 rounded-xl border border-green-100 dark:border-green-800">
            <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">Total Blogs</h3>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">48</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/30 p-6 rounded-xl border border-purple-100 dark:border-purple-800">
            <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100">Total Comments</h3>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">156</p>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/30 p-6 rounded-xl border border-orange-100 dark:border-orange-800">
            <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100">Pending Approval</h3>
            <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mt-2">3</p>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
           <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
           <p className="text-gray-500 dark:text-gray-400">Activity logs and detailed management tables will appear here.</p>
        </div>
      </motion.div>
    </div>
  );
}
