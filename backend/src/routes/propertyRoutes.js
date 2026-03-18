import { Router } from "express";
import {
  createProperty,
  deleteProperty,
  getProperties,
  getPropertyById,
  updatePropertyStatus,
} from "../controllers/propertyController.js";
import { upload } from "../utils/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const propertyRouter = Router();

propertyRouter.get("/", asyncHandler(getProperties));
propertyRouter.get("/:id", asyncHandler(getPropertyById));
propertyRouter.post("/", upload.array("images", 6), asyncHandler(createProperty));
propertyRouter.patch("/:id/status", asyncHandler(updatePropertyStatus));
propertyRouter.delete("/:id", asyncHandler(deleteProperty));

export { propertyRouter };
