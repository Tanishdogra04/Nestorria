import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { apiFetch } from "../utils/api";

/**
 * Responsive MyBookings component
 *
 * Supports date fields:
 *  - startDate / endDate
 *  - checkIn / checkOut
 *  - checkInDate / checkOutDate
 *
 * Small-screen improvements:
 *  - Buttons stack vertically on small screens (full-width)
 *  - Image scales responsively
 *  - Booking summary becomes single-column on mobile
 *  - Booking actions are easier to tap on mobile
 */

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [actionState, setActionState] = useState({});
  const { currency, user } = useAppContext();

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const fetchBookings = async () => {
    setLoadingBookings(true);
    try {
      const clerkId = user?.id || "demo_user_001";
      const data = await apiFetch(
        `/bookings?userId=${encodeURIComponent(clerkId)}`,
      );
      setBookings(data || []);
    } catch {
      setBookings([]);
    } finally {
      setLoadingBookings(false);
    }
  };

  const moneyFormatter = (value) => {
    try {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: currency || "INR",
        maximumFractionDigits: 0,
      }).format(value);
    } catch {
      return value;
    }
  };

  const setBookingAction = (id, patch) =>
    setActionState((s) => ({
      ...(s || {}),
      [id]: { ...(s[id] || {}), ...patch },
    }));

  const findBookingDate = (booking) => {
    // return { checkIn, checkOut } strings or null
    const candidates = [
      ["startDate", "endDate"],
      ["checkIn", "checkOut"],
      ["checkInDate", "checkOutDate"],
    ];
    for (const [inKey, outKey] of candidates) {
      if (booking[inKey] || booking[outKey]) {
        return {
          checkIn: booking[inKey] || booking[outKey] || null,
          checkOut: booking[outKey] || booking[inKey] || null,
        };
      }
    }
    return { checkIn: null, checkOut: null };
  };

  const formatDate = (raw) => {
    if (!raw) return "-";
    try {
      return new Date(raw).toLocaleDateString();
    } catch {
      return raw;
    }
  };

  const handleCancel = (bookingId) => {
    const booking = bookings.find((b) => b._id === bookingId);
    if (!booking) return;
    if (booking.status === "cancelled") return;

    const ok = window.confirm("Are you sure you want to cancel this booking?");
    if (!ok) return;

    setBookingAction(bookingId, { cancelling: true });

    apiFetch(`/bookings/${bookingId}/cancel`, {
      method: "PATCH",
    })
      .then((updated) => {
        setBookings((prev) =>
          prev.map((b) => (b._id === bookingId ? { ...b, ...updated } : b)),
        );
      })
      .catch(() => {
        alert("Failed to cancel booking.");
      })
      .finally(() => {
        setBookingAction(bookingId, { cancelling: false });
      });
  };

  const handlePayNow = (bookingId) => {
    const booking = bookings.find((b) => b._id === bookingId);
    if (!booking || booking.isPaid || booking.status === "cancelled") return;

    setBookingAction(bookingId, { paying: true });

    apiFetch(`/bookings/${bookingId}/pay`, {
      method: "PATCH",
    })
      .then((updated) => {
        setBookings((prev) =>
          prev.map((b) => (b._id === bookingId ? { ...b, ...updated } : b)),
        );
        alert("Payment successful. Booking marked as paid.");
      })
      .catch(() => {
        alert("Failed to process payment.");
      })
      .finally(() => {
        setBookingAction(bookingId, { paying: false });
      });
  };

  const handleCopyId = async (bookingId) => {
    try {
      await navigator.clipboard.writeText(bookingId);
      // small visual feedback could be added per-booking; for now just alert
      // (replace with a toast in a real app)
      alert("Booking ID copied to clipboard");
    } catch {
      // fallback
      window.prompt("Copy booking ID:", bookingId);
    }
  };

  return (
    <div className="maxx-padd-container bg-gradient-to-r from-[#fffbee] to-white py-12 sm:py-16 pt-24">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2">My Bookings</h2>
        <p className="text-sm text-gray-600 mb-6">
          Manage your bookings — pay outstanding amounts or cancel bookings.
          (Mobile-friendly)
        </p>

        {loadingBookings ? (
          <div className="py-12 text-center text-gray-500">
            Loading bookings…
          </div>
        ) : bookings.length === 0 ? (
          <div className="py-12 text-center text-gray-600">
            No bookings found.
          </div>
        ) : (
          <div className="space-y-5">
            {bookings.map((booking) => {
              const aState = actionState[booking._id] || {};
              const isCancelled = booking.status === "cancelled";
              const { checkIn, checkOut } = findBookingDate(booking);

              return (
                <article
                  key={booking._id}
                  className={`p-4 sm:p-5 rounded-lg shadow-sm bg-white border ${
                    isCancelled ? "opacity-80" : ""
                  }`}
                  aria-labelledby={`booking-${booking._id}-title`}
                >
                  <div className="flex gap-4 sm:gap-6 flex-col sm:flex-row">
                    {/* Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={booking.property?.images?.[0] || ""}
                        alt={booking.property?.title || "Property image"}
                        className="w-full sm:w-32 h-36 sm:h-24 object-cover rounded-md"
                      />
                    </div>

                    {/* Main content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3
                            id={`booking-${booking._id}-title`}
                            className="text-lg sm:text-xl font-medium line-clamp-1"
                          >
                            {booking.property?.title || "Property"}
                          </h3>

                          <p className="text-sm text-gray-500 mt-1">
                            Guests:{" "}
                            <span className="font-medium">
                              {booking.guests}
                            </span>
                          </p>
                        </div>

                        {/* Badges */}
                        <div className="flex-shrink-0 flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              booking.isPaid
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                            aria-live="polite"
                          >
                            {booking.isPaid ? "Paid" : "Not Paid"}
                          </span>

                          <span
                            className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              booking.status === "cancelled"
                                ? "bg-red-100 text-red-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {booking.status === "cancelled"
                              ? "Cancelled"
                              : "Confirmed"}
                          </span>
                        </div>
                      </div>

                      {/* Price & dates row (wraps on small screens) */}
                      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-2 text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Total:</span>
                          <span>{moneyFormatter(booking.totalPrice)}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-medium">Check-in:</span>
                          <span className="text-gray-600">
                            {formatDate(checkIn)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-medium">Check-out:</span>
                          <span className="text-gray-600">
                            {formatDate(checkOut)}
                          </span>
                        </div>
                      </div>

                      {/* Summary (mobile-first single column, 3-col on sm+) */}
                      <div className="mt-4 border-t pt-3">
                        <h4 className="font-semibold mb-2 text-gray-700">
                          Booking Summary
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-gray-700">
                          <div className="flex flex-col">
                            <span className="text-sm text-gray-500">
                              Booking ID
                            </span>
                            <div className="mt-1 flex items-center gap-2">
                              <code className="font-mono text-xs break-all">
                                {booking._id}
                              </code>
                              <button
                                type="button"
                                onClick={() => handleCopyId(booking._id)}
                                className="ml-auto text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200"
                                aria-label={`Copy booking id ${booking._id}`}
                              >
                                Copy
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-col">
                            <span className="text-sm text-gray-500">
                              Check-in
                            </span>
                            <span className="mt-1">{formatDate(checkIn)}</span>
                          </div>

                          <div className="flex flex-col">
                            <span className="text-sm text-gray-500">
                              Check-out
                            </span>
                            <span className="mt-1">{formatDate(checkOut)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Actions: stack on mobile, inline on sm+ */}
                      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
                        <button
                          onClick={() => handleCancel(booking._id)}
                          disabled={isCancelled || aState.cancelling}
                          className={`w-full sm:w-auto px-4 py-2 rounded-md text-sm font-medium border ${
                            isCancelled
                              ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                              : "bg-white text-red-600 border-red-200 hover:bg-red-50"
                          }`}
                          aria-disabled={isCancelled}
                        >
                          {aState.cancelling
                            ? "Cancelling..."
                            : isCancelled
                              ? "Cancelled"
                              : "Cancel Booking"}
                        </button>

                        {!booking.isPaid && !isCancelled && (
                          <button
                            onClick={() => handlePayNow(booking._id)}
                            disabled={aState.paying}
                            className={`w-full sm:w-auto px-4 py-2 rounded-md text-sm font-medium ${
                              aState.paying
                                ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                                : "bg-blue-600 text-white hover:bg-blue-700"
                            }`}
                            aria-label={`Pay for booking ${booking._id}`}
                          >
                            {aState.paying
                              ? "Processing..."
                              : `Pay Now (${moneyFormatter(booking.totalPrice)})`}
                          </button>
                        )}

                        {booking.isPaid && (
                          <span className="inline-flex items-center justify-center w-full sm:w-auto text-sm text-green-700 bg-green-50 px-3 py-2 rounded-md">
                            Payment received
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
