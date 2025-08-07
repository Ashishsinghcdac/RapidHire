import React, { useEffect, useState } from "react";
import { getAllBookingByServiceProvider, updateBookingStatus } from "../components/authentication/user-service";
import { toast } from "react-toastify";

const STATUS_OPTIONS = ["CONFIRMED", "COMPLETED"];

const ServiceProviderBookingInfo = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [statusUpdate, setStatusUpdate] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllBookingByServiceProvider();
      setBookings(data);
    } catch (err) {
      setError("Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = (bookingId, newStatus) => {
    setUpdatingId(bookingId);
    setStatusUpdate(newStatus);
  };

  const handleStatusUpdate = async (bookingId) => {
    try {
      await updateBookingStatus(bookingId, statusUpdate);
      setUpdatingId(null);
      setStatusUpdate("");
      fetchBookings();
      toast.success("Booking status updated successfully.");
    } catch (err) {
      setError("Failed to update status.");
      toast.error("Failed to update status.");
    }
  };

  return (
    <div
      className="container py-5"
      style={{
        minHeight: "80vh",
        background: "linear-gradient(120deg, #e0e7ff 0%, #f5f7fa 100%)",
        borderRadius: 16,
      }}
    >
      <h2 className="mb-5 fw-bold text-center" style={{ letterSpacing: 1.5 }}>
        <i className="bi bi-journal-check me-2" style={{ color: "#4B3BB6" }}></i>
        My Bookings
      </h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: 200 }}>
          <div className="spinner-border text-primary" role="status"></div>
          <span className="ms-3">Loading bookings...</span>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle shadow-sm" style={{ borderRadius: 12, overflow: "hidden" }}>
            <thead className="table-light">
              <tr>
                <th>
                  <i className="bi bi-hash"></i> Booking ID
                </th>
                <th>
                  <i className="bi bi-person-circle"></i> Customer Name
                </th>
                <th>
                  <i className="bi bi-briefcase"></i> Service Title
                </th>
                <th>
                  <i className="bi bi-calendar-event"></i> Booking Date
                </th>
                <th>
                  <i className="bi bi-info-circle"></i> Status
                </th>
                <th>
                  <i className="bi bi-pencil-square"></i> Update Status
                </th>
              </tr>
            </thead>
            <tbody>
              {bookings && bookings.length > 0 ? (
                bookings.map((booking) => (
                  <tr key={booking.bookingId}>
                    <td>{booking.bookingId}</td>
                    <td>{booking.customerName}</td>
                    <td>{booking.serviceTitle}</td>
                    <td>
                      {booking.bookingDate
                        ? new Date(booking.bookingDate).toLocaleString()
                        : ""}
                    </td>
                    <td>
                      <span
                        className={
                          booking.status === "CANCELLED"
                            ? "badge bg-danger"
                            : booking.status === "COMPLETED"
                            ? "badge bg-success"
                            : booking.status === "CONFIRMED"
                            ? "badge bg-primary"
                            : "badge bg-secondary"
                        }
                        style={{ fontSize: 13, letterSpacing: 1 }}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      {updatingId === booking.bookingId ? (
                        <div className="d-flex">
                          <select
                            className="form-select form-select-sm me-2"
                            value={statusUpdate}
                            onChange={(e) => setStatusUpdate(e.target.value)}
                          >
                            <option value="">Select Status</option>
                            {STATUS_OPTIONS.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                          <button
                            className="btn btn-success btn-sm me-1"
                            onClick={() => handleStatusUpdate(booking.bookingId)}
                          >
                            <i className="bi bi-check-lg"></i>
                          </button>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setUpdatingId(null)}
                          >
                            <i className="bi bi-x-lg"></i>
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            if (
                              booking.status === "COMPLETED" ||
                              booking.status === "CANCELLED"
                            ) {
                              toast.error("Booking is already closed");
                              return;
                            }
                            handleStatusChange(booking.bookingId, booking.status);
                          }}
                        >
                          <i className="bi bi-pencil-square me-1"></i>
                          Update Status
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ServiceProviderBookingInfo;