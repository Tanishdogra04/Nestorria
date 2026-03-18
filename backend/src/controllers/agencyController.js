import { Agency } from "../models/Agency.js";
import { Property } from "../models/Property.js";
import { Booking } from "../models/Booking.js";

const getImagePath = (req, fileName) => {
  if (!fileName) return "";
  return `${req.protocol}://${req.get("host")}/uploads/${fileName}`;
};

export async function createAgency(req, res) {
  const {
    agencyName,
    ownerName,
    email,
    phone,
    website,
    address,
    city,
    state,
    pincode,
    description,
    clerkId,
  } = req.body;

  if (!agencyName || !ownerName || !email || !phone || !address || !city) {
    return res.status(400).json({
      message: "agencyName, ownerName, email, phone, address and city are required.",
    });
  }

  const logoFile = req.files?.find((f) => f.fieldname === "logo");
  const documentFiles = req.files?.filter((f) => f.fieldname.startsWith("document_")) || [];

  const agency = await Agency.create({
    name: agencyName,
    contact: phone,
    email,
    address,
    city,
    state,
    pincode,
    website,
    description,
    logo: logoFile ? getImagePath(req, logoFile.filename) : "",
    documents: documentFiles.map((f) => getImagePath(req, f.filename)),
    owner: {
      clerkId: clerkId || "",
      username: ownerName,
      image: "https://randomuser.me/api/portraits/men/42.jpg",
      role: "agencyOwner",
    },
  });

  res.status(201).json({
    ok: true,
    id: agency._id,
    agency,
  });
}

export async function getAgencies(_req, res) {
  const agencies = await Agency.find().sort({ createdAt: -1 }).lean();
  res.json(agencies);
}

export async function deleteAgency(req, res) {
  const { id } = req.params;

  const agency = await Agency.findById(id);
  if (!agency) {
    return res.status(404).json({ message: "Agency not found." });
  }

  await Promise.all([
    Property.deleteMany({ agency: agency._id }),
    Booking.deleteMany({ agency: agency._id }),
    Agency.findByIdAndDelete(agency._id),
  ]);

  res.json({ message: "Agency and related records deleted." });
}
