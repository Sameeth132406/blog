"use client";

import { useState, useEffect } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function BlogFeed() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        // Only fetch published blogs for the public feed
        const res = await api.get('/blogs?status=published');
        setBlogs(res.data.data || []);
      } catch (err) {
        console.error(err);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center py-20">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"/>
        <p className="mt-4 text-gray-500 dark:text-gray-400">Loading blogs...</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">Latest from the community</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog, idx) => (
          <motion.div
            key={blog._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link
              href={`/blog/${blog._id}`}
              className="flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-200 group cursor-pointer h-full"
            >
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-semibold tracking-wide uppercase text-blue-600 dark:text-blue-400 mb-2">
                  {blog.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 mt-1 mb-3">
                  {blog.title}
                </h3>
                <div
                  className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 flex-grow"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-xs font-bold text-blue-600 dark:text-blue-300">
                      {blog.author?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {blog.author?.name || 'Anonymous'}
                      </p>
                      <time className="text-xs text-gray-500" dateTime={blog.createdAt}>
                        {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </time>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {blog.views}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      {blogs.length === 0 && (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">✍️</p>
          <p className="text-gray-500 dark:text-gray-400 text-lg">No published blogs yet. Be the first to create one!</p>
          <Link href="/editor" className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Write a post
          </Link>
        </div>
      )}
    </div>
  );
}
