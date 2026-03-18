import { Router } from "express";
import { getBlogs } from "../controllers/blogController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const blogRouter = Router();

blogRouter.get("/", asyncHandler(getBlogs));

export { blogRouter };
