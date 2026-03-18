import { Agency } from "../models/Agency.js";
import { Booking } from "../models/Booking.js";
import { Property } from "../models/Property.js";

export async function getBookings(req, res) {
  const clerkId = req.query.userId;
  const filter = clerkId ? { "user.clerkId": clerkId } : {};

  const bookings = await Booking.find(filter)
    .populate({ path: "property", populate: { path: "agency" } })
    .populate("agency")
    .sort({ createdAt: -1 })
    .lean();

  const normalized = bookings.map((booking) => ({
    ...booking,
    agency: booking.agency || booking.property?.agency,
  }));

  res.json(normalized);
}

export async function createBooking(req, res) {
  const { propertyId, user, checkInDate, checkOutDate, guests, paymentMethod } = req.body;

  if (!propertyId || !user?.clerkId || !checkInDate || !checkOutDate) {
    return res.status(400).json({
      message: "propertyId, user.clerkId, checkInDate and checkOutDate are required.",
    });
  }

  const property = await Property.findById(propertyId).populate("agency");
  if (!property) {
    return res.status(404).json({ message: "Property not found." });
  }

  const totalPrice = Number(property.price?.rent || property.price?.sale || 0);

  const booking = await Booking.create({
    user: {
      clerkId: user.clerkId,
      name: user.name || "Guest User",
      email: user.email || "",
      image: user.image || "",
    },
    property: property._id,
    agency: property.agency?._id,
    checkInDate,
    checkOutDate,
    totalPrice,
    guests: Number(guests) || 1,
    paymentMethod: paymentMethod || "Pay at Check-in",
    status: "pending",
    isPaid: false,
  });

  const populated = await booking.populate([{ path: "property", populate: { path: "agency" } }, { path: "agency" }]);

  res.status(201).json(populated);
}

export async function cancelBooking(req, res) {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: "cancelled" },
    { new: true }
  )
    .populate({ path: "property", populate: { path: "agency" } })
    .populate("agency");

  if (!booking) {
    return res.status(404).json({ message: "Booking not found." });
  }

  res.json(booking);
}

export async function payBooking(req, res) {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { isPaid: true, status: "confirmed" },
    { new: true }
  )
    .populate({ path: "property", populate: { path: "agency" } })
    .populate("agency");

  if (!booking) {
    return res.status(404).json({ message: "Booking not found." });
  }

  res.json(booking);
}

export async function updateBookingStatus(req, res) {
  const { status, isPaid } = req.body;

  if (status && !["pending", "confirmed", "cancelled"].includes(status)) {
    return res.status(400).json({ message: "Invalid booking status." });
  }

  const patch = {};
  if (typeof status === "string") patch.status = status;
  if (typeof isPaid === "boolean") patch.isPaid = isPaid;

  const booking = await Booking.findByIdAndUpdate(req.params.id, patch, {
    new: true,
  })
    .populate({ path: "property", populate: { path: "agency" } })
    .populate("agency");

  if (!booking) {
    return res.status(404).json({ message: "Booking not found." });
  }

  res.json(booking);
}

export async function getOwnerStats(req, res) {
  const ownerId = req.query.ownerId;
  const agencies = await Agency.find(ownerId ? { "owner.clerkId": ownerId } : {}).select("_id");
  const agencyIds = agencies.map((agency) => agency._id);

  const [totalProperties, bookings, pendingPayments] = await Promise.all([
    Property.countDocuments(agencyIds.length ? { agency: { $in: agencyIds } } : {}),
    Booking.find(agencyIds.length ? { agency: { $in: agencyIds } } : {})
      .populate("property")
      .sort({ createdAt: -1 })
      .limit(8)
      .lean(),
    Booking.aggregate([
      ...(agencyIds.length ? [{ $match: { agency: { $in: agencyIds } } }] : []),
      { $match: { isPaid: false } },
      { $group: { _id: null, total: { $sum: "$totalPrice" } } },
    ]),
  ]);

  const activeBookings = bookings.filter((booking) => booking.status !== "cancelled").length;
  const earnings = bookings
    .filter((booking) => booking.isPaid)
    .reduce((sum, booking) => sum + Number(booking.totalPrice || 0), 0);

  const activity = bookings.map((booking) => ({
    id: booking._id,
    title: booking.property?.title || "Property",
    action: booking.status === "cancelled" ? "Booking cancelled" : "New booking",
    when: new Date(booking.createdAt).toLocaleDateString("en-IN"),
  }));

  res.json({
    cards: [
      { title: "Total Properties", value: totalProperties },
      { title: "Active Bookings", value: activeBookings },
      { title: "Earnings (this month)", value: `₹${earnings.toLocaleString("en-IN")}` },
      {
        title: "Pending Payments",
        value: `₹${Number(pendingPayments[0]?.total || 0).toLocaleString("en-IN")}`,
      },
    ],
    recent: activity,
  });
}
