import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    agency: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agency",
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    country: { type: String, default: "India", trim: true },
    propertyType: { type: String, required: true, trim: true },
    price: {
      rent: { type: Number, default: 0 },
      sale: { type: Number, default: 0 },
    },
    facilities: {
      bedrooms: { type: Number, default: 1 },
      bathrooms: { type: Number, default: 1 },
      garages: { type: Number, default: 0 },
    },
    area: { type: Number, default: 0 },
    amenities: { type: [String], default: [] },
    images: { type: [String], default: [] },
    isAvailable: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ["available", "inactive", "active"],
      default: "available",
      index: true,
    },
  },
  { timestamps: true }
);

export const Property = mongoose.model("Property", propertySchema);
