import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";
import PropertyImages from "../components/PropertyImages";
import { assets, cities } from "../assets/data";
import { apiFetch } from "../utils/api";

const PropertyDetails = () => {
  const { properties, user } = useAppContext();
  const [property, setProperty] = useState(null);
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    if (properties?.length > 0) {
      const found = properties.find((p) => p._id === id);
      if (found) setProperty(found);
    }
  }, [properties, id]);

  const handleBooking = async (event) => {
    event.preventDefault();

    if (!checkInDate || !checkOutDate) {
      alert("Please select check-in and check-out dates.");
      return;
    }

    if (new Date(checkOutDate) < new Date(checkInDate)) {
      alert("Check-out must be after check-in.");
      return;
    }

    setBookingLoading(true);
    try {
      await apiFetch("/bookings", {
        method: "POST",
        body: JSON.stringify({
          propertyId: property._id,
          checkInDate,
          checkOutDate,
          guests: Number(guests) || 1,
          paymentMethod: "Pay at Check-in",
          user: {
            clerkId: user?.id || "demo_user_001",
            name: user?.fullName || user?.firstName || "Guest User",
            email: user?.primaryEmailAddress?.emailAddress || "",
            image: user?.imageUrl || "",
          },
        }),
      });
      alert("Booking created successfully.");
      setCheckInDate("");
      setCheckOutDate("");
      setGuests(1);
    } catch (error) {
      alert(error.message || "Failed to create booking.");
    } finally {
      setBookingLoading(false);
    }
  };

  if (!property) return null;

  return (
    <div className="bg-gradient-to-r from-[#fffbee] to-white py-28">
      <div className="max-padd-container">
        {/* Property Images */}
        <PropertyImages property={property} />

        {/* Details Container */}
        <div className="flex flex-col xl:flex-row gap-8 mt-6">
          {/* Left Side */}
          <div className="p-4 flex-2 rounded-xl border border-slate-900/10">
            {/* Address */}
            <p className="flexStart gap-x-2">
              <img src={assets.pin} alt="pin" width={19} />
              <span>{property.address}</span>
            </p>

            {/* Title and Price */}
            <div className="flex justify-between items-start my-1">
              <h3 className="h3">{property.title}</h3>
              <div className="bold-18">
                ₹{property.price?.sale} | ₹{property.price?.rent}.00/night
              </div>
            </div>

            {/* Type and Rating */}
            <div className="flex justify-between items-start my-1">
              <h4 className="h4 text-secondary">{property.propertyType}</h4>
              <div className="flex items-baseline gap-2 text-secondary relative top-1.5">
                <h4 className="bold-18 relative bottom-0.5 text-black">5.0</h4>
                {[...Array(5)].map((_, i) => (
                  <img key={i} src={assets.star} alt="star" width={18} />
                ))}
              </div>
            </div>

            {/* Facilities */}
            <div className="flex gap-x-4 mt-3">
              <p className="flexCenter gap-x-2 border-r border-slate-900/50 pr-4 font-[500]">
                <img src={assets.bed} alt="bed" width={19} />
                {property.facilities?.bedrooms}
              </p>
              <p className="flexCenter gap-x-2 border-r border-slate-900/50 pr-4 font-[500]">
                <img src={assets.bath} alt="bath" width={19} />
                {property.facilities?.bathrooms}
              </p>
              <p className="flexCenter gap-x-2 border-r border-slate-900/50 pr-4 font-[500]">
                <img src={assets.car} alt="garage" width={19} />
                {property.facilities?.garage}
              </p>
              <p className="flexCenter gap-x-2 border-r border-slate-900/50 pr-4 font-[500]">
                <img src={assets.ruler} alt="area" width={19} />
                400
              </p>
            </div>

            {/* Property Description */}
            <div className="mt-6">
              <h4 className="h4 mt-4 mb-1">Property Details</h4>
              <p className="mb-4">{property.description}</p>
            </div>

            {/* Amenities */}
            <h4 className="h4 mt-6 mb-2">Amenities</h4>
            <div className="flex gap-3 flex-wrap">
              {property.amenities?.map((amenity, index) => (
                <div
                  key={index}
                  className="p-3 py-1 rounded-lg bg-secondary/10 ring-1 ring-slate-900/10 text-sm"
                >
                  {amenity}
                </div>
              ))}
            </div>

            {/* Check Availability Form */}
            <form
              onSubmit={handleBooking}
              className="text-gray-500 rounded-lg px-6 py-4 flex flex-col lg:flex-row gap-4 max-w-md lg:max-w-full ring-1 ring-slate-900/5 relative mt-10"
            >
              {/* Check-in */}
              <div className="flex flex-col w-full lg:w-1/4">
                <label
                  htmlFor="checkinDate"
                  className="flex items-center gap-2 text-gray-600 font-semibold text-sm"
                >
                  <img
                    src={assets.calendar}
                    alt="calendarIcon"
                    className="w-4 h-4 sm:w-5 sm:h-5"
                  />
                  Check-in
                </label>
                <input
                  type="date"
                  id="checkinDate"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="rounded bg-secondary/10 border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
                />
              </div>

              {/* Check-out */}
              <div className="flex flex-col w-full lg:w-1/4">
                <label
                  htmlFor="checkoutDate"
                  className="flex items-center gap-2 text-gray-600 font-semibold text-sm"
                >
                  <img
                    src={assets.calendar}
                    alt="calendarIcon"
                    className="w-4 h-4 sm:w-5 sm:h-5"
                  />
                  Check-out
                </label>
                <input
                  type="date"
                  id="checkoutDate"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="rounded bg-secondary/10 border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
                />
              </div>

              {/* Guests */}
              <div className="flex flex-col w-full lg:w-1/4">
                <label
                  htmlFor="guests"
                  className="flex items-center gap-2 text-gray-600 font-semibold text-sm"
                >
                  <img
                    src={assets.user}
                    alt="userIcon"
                    className="w-4 h-4 sm:w-5 sm:h-5"
                  />
                  Guests
                </label>
                <input
                  type="number"
                  id="guests"
                  min="1"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="border bg-secondary/10 border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={bookingLoading}
                className="flexCenter gap-1 rounde-md btn-dark min-w-44"
              >
                {" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
                  />
                </svg>
                {bookingLoading ? "Booking..." : "Book Property"}
              </button>
            </form>
          </div>
          {/* RIGHT SIDE  */}
          <div className="flex-1 max-w-sm">
            <div className="p-6 rounded-xl border border-slate-900/10">
              <h4 className="h4 mb-3">Contact Agent</h4>
              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="p-2 py-1 border border-gray-300 rounded-md text-sm placeholder-gray-500"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="p-2 py-1 border border-gray-300 rounded-md text-sm placeholder-gray-500"
                  required
                />
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="p-2 py-1 border border-gray-300 rounded-md text-sm placeholder-gray-500"
                  required
                />
                <button
                  type="submit"
                  className="btn-secondary rounded-lg py-1.5"
                >
                  Send Message
                </button>
              </form>
              <h4 className="h4 mb-3 mt-8">For Buying Contact </h4>
              <div className="text-sm w-80 divide-y divide-gray-500/30 border border-gray-500/30 rounded">
                <div className="flex items-start justify-between p-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h5 className="h5">{property.agency.name}</h5>
                      <p className="bg-green-500/20 px-2 py-0.5 rounded-full text-xs text-green-600 border border-green-500/30">
                        Agency
                      </p>
                    </div>
                    <p>Agency Office</p>
                  </div>
                  <img
                    src={property.agency.owner.image}
                    alt="owner-image"
                    className="h-10 w-10 rounded-full"
                  />
                </div>
                <div>
                  <div className="flexStart gap-2 p-1.5">
                    <div className="bg-green-500/20 p-1 rounded-full border border-green-500/30">
                      <img src={assets.phone} alt="phone" width={14} />
                    </div>
                    <p>{property.agency.contact}</p>
                  </div>
                  <div className="flexStart gap-2 p-1.5">
                    <div className=" bg-green-500/20 p-1 rounded-full border border-green-500/30">
                      <img src={assets.mail} alt="phone" width={14} />
                    </div>
                    <p>{property.agency.email}</p>
                  </div>
                  <div className="flex items-center divide-x divide-gray-500/30">
                    <button className="flex Items-center justify-center gap-2 w-1/2 py-3 cursor-pointer">
                      <img src={assets.mail} alt="mail" width={19} />
                      Send Mail
                    </button>
                    <button className="flex Items-center justify-center gap-2 w-1/2 py-3 cursor-pointer">
                      <img src={assets.phone} alt="mail" width={19} />
                      Call Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
