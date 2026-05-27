"use client";

import { useAuthStore } from '@/store/authStore';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import api from '@/lib/axios';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuthStore();
  const router = useRouter();
  const [myBlogs, setMyBlogs] = useState<any[]>([]);
  const [blogsLoading, setBlogsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      if (!isAuthenticated) return;
      try {
        const res = await api.get('/blogs');
        // Filter blogs by current user
        const allBlogs = res.data.data || [];
        const userBlogs = allBlogs.filter((b: any) => b.author?._id === user?.id || b.author?.id === user?.id);
        setMyBlogs(userBlogs);
      } catch (err) {
        console.error(err);
      } finally {
        setBlogsLoading(false);
      }
    };
    if (!isLoading && isAuthenticated) {
      fetchMyBlogs();
    }
  }, [isAuthenticated, isLoading, user]);

  const handleDelete = async (blogId: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await api.delete(`/blogs/${blogId}`);
      setMyBlogs(prev => prev.filter(b => b._id !== blogId));
      toast.success('Blog post deleted');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to delete');
    }
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"/>
    </div>
  );

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 mb-8">
          <div className="flex items-center space-x-6">
            <div className="h-20 w-20 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center text-3xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-semibold rounded-full capitalize">
                {user.role}
              </span>
            </div>
            <div className="ml-auto">
              <Link
                href="/editor"
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Write New Post
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 dark:border-gray-700">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{myBlogs.length}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Posts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {myBlogs.filter(b => b.status === 'published').length}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Published</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {myBlogs.reduce((acc, b) => acc + (b.views || 0), 0)}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Views</p>
            </div>
          </div>
        </div>

        {/* My Posts */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Posts</h2>
            <Link
              href="/editor"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium"
            >
              + New post
            </Link>
          </div>

          {blogsLoading ? (
            <div className="text-center py-10">
              <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"/>
            </div>
          ) : myBlogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-4xl mb-3">📝</p>
              <p className="text-gray-500 dark:text-gray-400 mb-4">You haven&apos;t written any posts yet.</p>
              <Link
                href="/editor"
                className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Write your first post
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {myBlogs.map((blog) => (
                <motion.div
                  key={blog._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-700 transition-all group"
                >
                  <div className="flex-1 min-w-0 mr-4">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${
                        blog.status === 'published'
                          ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300'
                          : 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
                      }`}>
                        {blog.status}
                      </span>
                      <span className="text-xs text-gray-400">{blog.category}</span>
                    </div>
                    <Link
                      href={`/blog/${blog._id}`}
                      className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-1"
                    >
                      {blog.title}
                    </Link>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      {' · '}{blog.views} views
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Link
                      href={`/blog/${blog._id}`}
                      className="px-3 py-1.5 text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-600 transition-all"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => handleDelete(blog._id)}
                      className="px-3 py-1.5 text-xs text-red-500 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-200 dark:hover:border-red-700 transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
