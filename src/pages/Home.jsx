import React from 'react'
import blogs from "../data/blog.json";
import BlogCard from "../components/BlogCard";
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
        ✨ Latest Blogs
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <Link 
            key={blog.id} 
            to={`/post/${blog.id}`} 
            className="transform transition duration-300 hover:scale-105"
          >
            <div className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-[2px] rounded-2xl shadow-lg">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 h-full flex flex-col justify-between">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
                  {blog.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 flex-grow">
                  {blog.description}...
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-blue-600 dark:text-blue-400">
                  Read More →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home
