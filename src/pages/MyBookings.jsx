import React, { useEffect, useState } from "react";
import { getMyBookings, updateBookingStatus } from "../components/authentication/user-service";
import { toast } from "react-toastify";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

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
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center">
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
                    <button
                      className="btn btn-outline-danger btn-sm"
                      disabled={updatingId === b.bookingId || b.status === "CANCELLED"}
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
                <td colSpan={6} className="text-center">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBookings;