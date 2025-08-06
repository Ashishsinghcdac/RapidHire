import React, { useEffect, useState } from "react";
import { getAllBookings, updateBookingStatus } from "../components/authentication/user-service";
import { toast } from "react-toastify";

const STATUS_OPTIONS = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];

const AdminBookingInfo = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [statusUpdate, setStatusUpdate] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllBookings();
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

  // Get unique service titles for filter dropdown
  const serviceTitles = Array.from(
    new Set(bookings.map((b) => b.serviceTitle).filter(Boolean))
  );

  // Filter bookings by selected service title
  const filteredBookings = serviceFilter
    ? bookings.filter((b) => b.serviceTitle === serviceFilter)
    : bookings;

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

  if (loading) return <p>Loading bookings...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="container py-4">
      <h3 className="mb-4 fw-bold text-center">All Bookings</h3>
      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
          >
            <option value="">All Service Titles</option>
            {serviceTitles.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Booking ID</th>
              <th>User Name</th>
              <th>Service Provider</th>
              <th>Service Title</th>
              <th>Booking Date</th>
              <th>Status</th>
              <th>Total Price</th>
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings && filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <tr key={booking.bookingId}>
                  <td>{booking.bookingId}</td>
                  <td>{booking.userName}</td>
                  <td>{booking.serviceProviderName}</td>
                  <td>{booking.serviceTitle}</td>
                  <td>
                    {booking.bookingDate
                      ? new Date(booking.bookingDate).toLocaleString()
                      : ""}
                  </td>
                  <td>{booking.status}</td>
                  <td>{booking.totalPrice}</td>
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
                          Save
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setUpdatingId(null)}
                        >
                          Cancel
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
                            toast.error("Cannot update, Booking already closed");
                            return;
                          }
                          handleStatusChange(booking.bookingId, booking.status);
                        }}
                      >
                        Update Status
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default AdminBookingInfo;