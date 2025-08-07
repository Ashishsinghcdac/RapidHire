import React, { useEffect, useState } from "react";
import { getMyBookings, updateBookingStatus, submitRating } from "../components/authentication/user-service";
import { toast } from "react-toastify";

const Star = ({ filled, onClick }) => (
  <span
    style={{
      color: filled ? "#FFD600" : "#e0e0e0",
      fontSize: 28,
      cursor: "pointer",
      transition: "color 0.2s",
      marginRight: 2,
    }}
    onClick={onClick}
    role="button"
  >
    ★
  </span>
);

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [ratingBooking, setRatingBooking] = useState(null);
  const [ratingValue, setRatingValue] = useState(0);
  const [review, setReview] = useState("");
  const [submittingRating, setSubmittingRating] = useState(false);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const data = await getMyBookings();
        setBookings(data);
      } catch {
        toast.error("Failed to load bookings.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleCancel = async (booking) => {
    if (booking.status === "CANCELLED" || booking.status === "COMPLETED") {
      toast.info("Booking already closed !");
      return;
    }
    setUpdatingId(booking.bookingId);
    try {
      await updateBookingStatus(booking.bookingId, "CANCELLED");
      toast.success("Booking cancelled successfully");
      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === booking.bookingId ? { ...b, status: "CANCELLED" } : b
        )
      );
    } catch {
      toast.error("Failed to cancel booking");
    } finally {
      setUpdatingId(null);
    }
  };

  const openRatingModal = (booking) => {
    setRatingBooking(booking);
    setRatingValue(0);
    setReview("");
    setShowRatingModal(true);
  };

  const handleSubmitRating = async () => {
    if (!ratingValue) {
      toast.error("Please select a rating.");
      return;
    }
    setSubmittingRating(true);
    try {
      await submitRating({
        bookingId: ratingBooking.bookingId,
        rating: ratingValue,
        review,
      });
      toast.success("Rating submitted!");
      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === ratingBooking.bookingId
            ? { ...b, rating: ratingValue }
            : b
        )
      );
      setShowRatingModal(false);
    } catch {
      toast.error("Failed to submit rating.");
    } finally {
      setSubmittingRating(false);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">My Bookings</h2>
      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>Booking ID</th>
              <th>Service</th>
              <th>Service Provider</th>
              <th>Booking Date</th>
              <th>Status</th>
              <th>Rating</th>
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center">
                  Loading...
                </td>
              </tr>
            ) : bookings.length > 0 ? (
              bookings.map((b) => (
                <tr key={b.bookingId}>
                  <td>{b.bookingId}</td>
                  <td>{b.serviceName}</td>
                  <td>{b.serviceProviderName}</td>
                  <td>
                    {b.bookingDate
                      ? new Date(b.bookingDate).toLocaleString()
                      : ""}
                  </td>
                  <td>
                    <span
                      className={
                        b.status === "CANCELLED"
                          ? "badge bg-danger"
                          : b.status === "COMPLETED"
                          ? "badge bg-success"
                          : b.status === "CONFIRMED"
                          ? "badge bg-primary"
                          : "badge bg-secondary"
                      }
                    >
                      {b.status}
                    </span>
                  </td>
                  <td>
                    {b.rating ? (
                      <span style={{ color: "#FFD600", fontWeight: 600 }}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i}>{i < b.rating ? "★" : "☆"}</span>
                        ))}
                        <span className="ms-1 text-dark">{b.rating}</span>
                      </span>
                    ) : b.status === "COMPLETED" ? (
                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => openRatingModal(b)}
                      >
                        Rate
                      </button>
                    ) : (
                      <span className="text-muted small">
                        {b.status === "CANCELLED"
                          ? "Not allowed"
                          : "Not available"}
                      </span>
                    )}
                  </td>
                  <td>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      disabled={
                        updatingId === b.bookingId ||
                        b.status === "CANCELLED" ||
                        b.status === "COMPLETED"
                      }
                      onClick={() => handleCancel(b)}
                    >
                      {updatingId === b.bookingId ? (
                        <span className="spinner-border spinner-border-sm"></span>
                      ) : (
                        "Cancel Booking"
                      )}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Rating Modal */}
      {showRatingModal && (
        <div
          className="modal fade show"
          style={{
            display: "block",
            background: "rgba(0,0,0,0.5)",
            zIndex: 1050,
          }}
          tabIndex="-1"
          role="dialog"
        >
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content rounded-4">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  Rate Booking #{ratingBooking?.bookingId}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setShowRatingModal(false)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <div className="mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      filled={i < ratingValue}
                      onClick={() => setRatingValue(i + 1)}
                    />
                  ))}
                </div>
                <textarea
                  className="form-control mb-3"
                  placeholder="Write a review (optional)"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  rows={3}
                  maxLength={250}
                  style={{ resize: "none" }}
                />
                <button
                  className="btn btn-primary px-4"
                  disabled={submittingRating}
                  onClick={handleSubmitRating}
                >
                  {submittingRating ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    "Submit Rating"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;