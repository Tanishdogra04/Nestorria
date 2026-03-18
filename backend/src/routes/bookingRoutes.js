import { Router } from "express";
import {
  cancelBooking,
  createBooking,
  getBookings,
  getOwnerStats,
  payBooking,
  updateBookingStatus,
} from "../controllers/bookingController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const bookingRouter = Router();

bookingRouter.get("/", asyncHandler(getBookings));
bookingRouter.post("/", asyncHandler(createBooking));
bookingRouter.patch("/:id/cancel", asyncHandler(cancelBooking));
bookingRouter.patch("/:id/pay", asyncHandler(payBooking));
bookingRouter.patch("/:id/status", asyncHandler(updateBookingStatus));
bookingRouter.get("/owner/stats", asyncHandler(getOwnerStats));

export { bookingRouter };
