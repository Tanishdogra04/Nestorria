import React, { useEffect, useState } from "react";
import { blogs as fallbackBlogs } from "../assets/data";
import { Link } from "react-router-dom";
import { apiFetch } from "../utils/api";

const Blog = () => {
  const [blogs, setBlogs] = useState(fallbackBlogs);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const data = await apiFetch("/blogs");
        if (Array.isArray(data) && data.length) {
          setBlogs(data);
        }
      } catch {
        setBlogs(fallbackBlogs);
      }
    };

    loadBlogs();
  }, []);

  return (
    <section className="bg-gradient-to-r from-[#fffbee] to-white min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-2">
            Latest Insights & Property Trends
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Stay informed with the latest real estate news and expert advice.
          </p>
        </div>

        {/* Blog Grid - 4 columns on large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {blogs.map((blog, index) => (
            <Link
              to={`/blog/${blog._id || index}`}
              key={blog._id || index}
              className="bg-[#fffbea] hover:bg-[#fff7da] rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group block"
            >
              {/* Blog Image */}
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Blog Content */}
              <div className="p-4">
                <p className="text-gray-500 text-sm mb-1">{blog.category}</p>
                <h3 className="font-semibold text-base text-gray-900 line-clamp-2 mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                  {blog.description}
                </p>

                {/* optional bottom label */}
                <span className="text-sm text-gray-900 font-medium underline opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  continue reading →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
