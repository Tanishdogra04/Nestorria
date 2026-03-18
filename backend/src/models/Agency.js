import mongoose from "mongoose";

const ownerSchema = new mongoose.Schema(
  {
    clerkId: { type: String, index: true },
    username: { type: String, required: true },
    image: { type: String, default: "https://randomuser.me/api/portraits/men/11.jpg" },
    role: { type: String, default: "agencyOwner" },
  },
  { _id: false }
);

const agencySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    owner: { type: ownerSchema, required: true },
    logo: { type: String },
    website: { type: String },
    description: { type: String },
    state: { type: String },
    pincode: { type: String },
    documents: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Agency = mongoose.model("Agency", agencySchema);
