import { Agency } from "../models/Agency.js";
import { Property } from "../models/Property.js";

const getImagePath = (req, fileName) => {
  if (!fileName) return "";
  return `${req.protocol}://${req.get("host")}/uploads/${fileName}`;
};

export async function getProperties(req, res) {
  const { city, type, sort } = req.query;

  const filter = {};
  if (city) filter.city = city;
  if (type) filter.propertyType = type;

  const sortBy = {};
  if (sort === "low") sortBy["price.sale"] = 1;
  if (sort === "high") sortBy["price.sale"] = -1;
  if (!sort) sortBy.createdAt = -1;

  const properties = await Property.find(filter)
    .populate("agency")
    .sort(sortBy)
    .lean();

  res.json(properties);
}

export async function getPropertyById(req, res) {
  const property = await Property.findById(req.params.id).populate("agency").lean();

  if (!property) {
    return res.status(404).json({ message: "Property not found" });
  }

  res.json(property);
}

export async function createProperty(req, res) {
  const {
    title,
    description,
    price,
    location,
    city,
    country,
    propertyType,
    bedrooms,
    bathrooms,
    garages,
    area,
    amenities,
    agencyId,
  } = req.body;

  if (!title || !price || !agencyId) {
    return res.status(400).json({ message: "title, price and agencyId are required." });
  }

  const agency = await Agency.findById(agencyId);
  if (!agency) {
    return res.status(404).json({ message: "Agency not found." });
  }

  const imageUrls = (req.files || []).map((file) => getImagePath(req, file.filename));

  const property = await Property.create({
    agency: agency._id,
    title,
    description: description || "",
    address: location || city || "",
    city: city || location || "Unknown",
    country: country || "India",
    propertyType: propertyType || "House",
    price: {
      rent: Number(price) || 0,
      sale: Number(price) || 0,
    },
    facilities: {
      bedrooms: Number(bedrooms) || 1,
      bathrooms: Number(bathrooms) || 1,
      garages: Number(garages) || 0,
    },
    area: Number(area) || 0,
    amenities:
      typeof amenities === "string"
        ? amenities
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        : [],
    images: imageUrls,
    status: "active",
  });

  const populated = await property.populate("agency");
  res.status(201).json(populated);
}

export async function updatePropertyStatus(req, res) {
  const { status } = req.body;

  if (!["active", "inactive", "available"].includes(status)) {
    return res.status(400).json({ message: "Invalid status." });
  }

  const updated = await Property.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  ).populate("agency");

  if (!updated) {
    return res.status(404).json({ message: "Property not found." });
  }

  res.json(updated);
}

export async function deleteProperty(req, res) {
  const deleted = await Property.findByIdAndDelete(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: "Property not found." });
  }

  res.json({ message: "Property deleted." });
}
