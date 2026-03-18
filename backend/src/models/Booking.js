import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      clerkId: { type: String, index: true, required: true },
      name: { type: String, required: true },
      email: { type: String },
      image: { type: String },
    },
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
      index: true,
    },
    agency: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agency",
      required: true,
      index: true,
    },
    checkInDate: { type: Date, required: true },
    checkOutDate: { type: Date, required: true },
    totalPrice: { type: Number, required: true },
    guests: { type: Number, default: 1 },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
      index: true,
    },
    paymentMethod: {
      type: String,
      enum: ["Stripe", "Pay at Check-in"],
      default: "Pay at Check-in",
    },
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Booking = mongoose.model("Booking", bookingSchema);
