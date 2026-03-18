import { Router } from "express";
import {
	createAgency,
	deleteAgency,
	getAgencies,
} from "../controllers/agencyController.js";
import { upload } from "../utils/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const agencyRouter = Router();

agencyRouter.get("/", asyncHandler(getAgencies));
agencyRouter.post("/", upload.any(), asyncHandler(createAgency));
agencyRouter.delete("/:id", asyncHandler(deleteAgency));

export { agencyRouter };
