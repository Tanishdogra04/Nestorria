import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { blogs as fallbackBlogs } from "../assets/data";
import { apiFetch } from "../utils/api";

const BlogDetail = () => {
  const { id } = useParams();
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

  const blog = useMemo(() => {
    if (!id) return null;

    const byMongoId = blogs.find((item) => item._id === id);
    if (byMongoId) return byMongoId;

    const numericIndex = Number(id);
    if (!Number.isNaN(numericIndex)) {
      return blogs[numericIndex] || null;
    }

    return null;
  }, [blogs, id]);

  if (!blog) {
    return (
      <div className="bg-gradient-to-r from-[#fffbee] to-white min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Blog not found
        </h2>
        <Link
          to="/blog"
          className="text-sm font-medium text-gray-900 underline hover:text-gray-700 transition"
        >
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  // Select 3 random related blogs (excluding the current one)
  const relatedBlogs = blogs
    .filter((b) => (blog?._id ? b._id !== blog._id : b.title !== blog?.title))
    .slice(0, 3);

  return (
    <section className="bg-gradient-to-r from-[#fffbee] to-white min-h-screen py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <Link
          to="/blog"
          className="text-gray-700 hover:text-black text-sm font-medium mb-8 inline-block transition"
        >
          ← Back to all blogs
        </Link>

        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden shadow-sm mb-8">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-[400px] object-cover"
          />
        </div>

        {/* Blog Info */}
        <p className="text-gray-500 text-sm mb-1">{blog.category}</p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6 leading-snug">
          {blog.title}
        </h1>

        {/* Blog Content */}
        <div className="text-gray-700 leading-relaxed text-[15px] space-y-5">
          <p>{blog.description}</p>

          <p>
            The real estate market continues to evolve, driven by technology,
            sustainability, and changing lifestyle needs. Whether you’re buying
            your first home or investing in commercial property, understanding
            the latest trends ensures smarter decisions and higher returns.
          </p>

          <p>
            Our research shows a significant rise in eco-friendly developments
            and smart-home integrations. Meanwhile, urban living remains in
            demand, with mixed-use spaces reshaping modern city life. These
            insights help you stay ahead in a competitive real estate
            environment.
          </p>

          <p>
            At Prime Solutions, we’re committed to providing market intelligence
            that empowers both investors and homeowners. Keep exploring our blog
            for more expert guidance, tips, and updates from the world of real
            estate.
          </p>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-gray-200 my-12"></div>

        {/* Related Blogs */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">
            Related Articles
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedBlogs.map((related, index) => (
              <Link
                key={related._id || index}
                to={`/blog/${related._id || blogs.indexOf(related)}`}
                className="bg-[#fffbea] hover:bg-[#fff7da] rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                <img
                  src={related.image}
                  alt={related.title}
                  className="w-full h-36 object-cover"
                />
                <div className="p-4">
                  <p className="text-gray-500 text-xs mb-1">
                    {related.category}
                  </p>
                  <h4 className="font-medium text-sm text-gray-900 line-clamp-2">
                    {related.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetail;
