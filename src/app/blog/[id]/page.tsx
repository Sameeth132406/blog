"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/axios';
import { motion } from 'framer-motion';
import Comments from '@/components/Comments';

export default function BlogDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      if (!id) return;
      try {
        const res = await api.get(`/blogs/${id}`);
        setBlog(res.data.data);
      } catch (err: any) {
        console.error(err);
        setError(err.response?.data?.error || 'Failed to load blog post');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  const getReadTime = (content: string) => {
    const text = content.replace(/<[^>]+>/g, '');
    const words = text.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200));
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mb-4"/>
        <p className="text-gray-500 dark:text-gray-400">Loading post...</p>
      </div>
    </div>
  );

  if (error || !blog) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <p className="text-6xl mb-4">😕</p>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Post not found</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">{error || 'This blog post does not exist or has been removed.'}</p>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Back navigation */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8 group"
      >
        <svg className="h-4 w-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-semibold tracking-wider uppercase text-xs rounded-full">
          {blog.category}
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mt-4 mb-6 leading-tight">
          {blog.title}
        </h1>

        <div className="flex items-center space-x-4 mb-10 pb-10 border-b border-gray-200 dark:border-gray-800">
          <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xl font-bold text-blue-600 dark:text-blue-300">
            {blog.author?.name?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          <div>
            <p className="text-gray-900 dark:text-white font-semibold">{blog.author?.name || 'Anonymous'}</p>
            <p className="text-gray-500 text-sm">
              {new Date(blog.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
              <span className="mx-2">·</span>
              {getReadTime(blog.content)} min read
              <span className="mx-2">·</span>
              {blog.views} views
            </p>
          </div>
        </div>

        <div
          className="prose prose-lg dark:prose-invert max-w-none prose-blue prose-headings:font-bold prose-a:text-blue-600"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {blog.tags && blog.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Tags</p>
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag: string, index: number) => (
                <span key={index} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-full text-sm hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <Comments blogId={blog._id} />
      </motion.div>
    </div>
  );
}
