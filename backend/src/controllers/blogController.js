import { Blog } from "../models/Blog.js";

export async function getBlogs(_req, res) {
  const blogs = await Blog.find().sort({ createdAt: -1 }).lean();
  res.json(blogs);
}
