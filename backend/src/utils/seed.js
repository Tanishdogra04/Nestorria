import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { Agency } from "../models/Agency.js";
import { Property } from "../models/Property.js";
import { Booking } from "../models/Booking.js";
import { Blog } from "../models/Blog.js";

const demoOwner = {
  clerkId: "demo_user_001",
  username: "Izabella Stress",
  image: "https://randomuser.me/api/portraits/women/44.jpg",
  role: "agencyOwner",
};

const blogSeed = [
  {
    title: "Top 10 Cities to Buy Property in 2025",
    category: "Market Trends",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    description:
      "Discover the most promising cities for real estate investment and future growth in 2025.",
  },
  {
    title: "How to Choose the Right Rental Property",
    category: "Renting Guide",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    description:
      "A practical guide to help renters select the perfect home based on lifestyle, budget, and location.",
  },
  {
    title: "Interior Design Trends for Modern Apartments",
    category: "Home Improvement",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    description:
      "Explore the latest interior design trends that add value and style to modern living spaces.",
  },
  {
    title: "A First-Time Home Buyer's Complete Checklist",
    category: "Buying Tips",
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80",
    description:
      "Step-by-step checklist every new home buyer should follow to make confident purchase decisions.",
  },
];

async function runSeed() {
  await connectDB();

  // Cleanup legacy index from earlier schema versions if present.
  try {
    await Property.collection.dropIndex("id_1");
  } catch {
    // Ignore if index does not exist.
  }
  try {
    await Booking.collection.dropIndex("id_1");
  } catch {
    // Ignore if index does not exist.
  }
  try {
    await Agency.collection.dropIndex("id_1");
  } catch {
    // Ignore if index does not exist.
  }
  try {
    await Blog.collection.dropIndex("id_1");
  } catch {
    // Ignore if index does not exist.
  }

  await Promise.all([
    Agency.deleteMany({}),
    Property.deleteMany({}),
    Booking.deleteMany({}),
    Blog.deleteMany({}),
  ]);

  const agency = await Agency.create({
    name: "Prime Solutions",
    contact: "0123456789",
    email: "contact@agencyname.com",
    address: "Suite 405, Midtown Business Tower, Park Avenue",
    city: "Los Angeles",
    owner: demoOwner,
  });

  const properties = await Property.insertMany([
    {
      agency: agency._id,
      title: "Luxury Villa in Chandigarh Sector 8",
      description:
        "Experience luxurious living in one of Chandigarh's most sought-after areas.",
      address: "House No. 122, Sector 8B, Chandigarh",
      city: "Chandigarh",
      country: "India",
      propertyType: "Villa",
      price: { rent: 95000, sale: 700000 },
      facilities: { bedrooms: 4, bathrooms: 3, garages: 2 },
      area: 4200,
      amenities: ["Modular Kitchen", "Garden", "Security System"],
      images: [
        "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&w=1200&q=80",
      ],
      isAvailable: true,
      status: "available",
    },
    {
      agency: agency._id,
      title: "3BHK Apartment in Gurgaon DLF Phase 5",
      description:
        "A beautiful 3BHK apartment in Gurgaon with world-class amenities and security.",
      address: "DLF Phase 5, Sector 54, Gurgaon, Haryana",
      city: "Gurgaon",
      country: "India",
      propertyType: "Apartment",
      price: { rent: 65000, sale: 180000 },
      facilities: { bedrooms: 3, bathrooms: 2, garages: 1 },
      area: 2100,
      amenities: ["Gym", "Swimming Pool", "Parking"],
      images: [
        "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      ],
      isAvailable: true,
      status: "available",
    },
    {
      agency: agency._id,
      title: "Cozy Hillview Cottage in Shimla",
      description:
        "Wake up to scenic mountain views from this beautiful cottage in Shimla.",
      address: "Kasumpti Road, Near Mall Road, Shimla",
      city: "Shimla",
      country: "India",
      propertyType: "House",
      price: { rent: 30000, sale: 90000 },
      facilities: { bedrooms: 2, bathrooms: 2, garages: 1 },
      area: 1500,
      amenities: ["Balcony", "Fireplace", "Terrace"],
      images: [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80",
      ],
      isAvailable: true,
      status: "available",
    },
  ]);

  await Booking.insertMany([
    {
      user: {
        clerkId: "demo_user_001",
        name: "Izabella Stress",
        email: "izabella@example.com",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      property: properties[0]._id,
      agency: agency._id,
      checkInDate: "2025-04-30T00:00:00.000Z",
      checkOutDate: "2025-05-01T00:00:00.000Z",
      totalPrice: 299,
      guests: 4,
      status: "pending",
      paymentMethod: "Stripe",
      isPaid: false,
    },
    {
      user: {
        clerkId: "demo_user_001",
        name: "Izabella Stress",
        email: "izabella@example.com",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      property: properties[1]._id,
      agency: agency._id,
      checkInDate: "2025-04-27T00:00:00.000Z",
      checkOutDate: "2025-04-28T00:00:00.000Z",
      totalPrice: 399,
      guests: 3,
      status: "pending",
      paymentMethod: "Pay at Check-in",
      isPaid: false,
    },
  ]);

  await Blog.insertMany(blogSeed);

  console.log("Seed completed successfully.");
  await mongoose.connection.close();
}

runSeed().catch(async (error) => {
  console.error("Seed failed", error);
  await mongoose.connection.close();
  process.exit(1);
});
