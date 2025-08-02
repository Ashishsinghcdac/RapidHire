import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="container py-5" style={{ minHeight: "80vh" }}>
      <h2 className="mb-4 fw-bold text-center">Admin Dashboard</h2>
      <div className="row g-4 justify-content-center">
        <div
          className="col-12 col-md-6 col-lg-3"
          onClick={() => navigate("/admin/user-info")}
          style={{ cursor: "pointer" }}
        >
          <div className="card shadow h-100 text-center p-4">
            <h5 className="fw-bold mb-2">User Info</h5>
            <p className="text-muted">View and manage all users</p>
          </div>
        </div>
        <div
          className="col-12 col-md-6 col-lg-3"
          onClick={() => navigate("/admin/booking-info")}
          style={{ cursor: "pointer" }}
        >
          <div className="card shadow h-100 text-center p-4">
            <h5 className="fw-bold mb-2">Booking Info</h5>
            <p className="text-muted">View and manage all bookings</p>
          </div>
        </div>
        <div
          className="col-12 col-md-6 col-lg-3"
          onClick={() => navigate("/admin/services-info")}
          style={{ cursor: "pointer" }}
        >
          <div className="card shadow h-100 text-center p-4">
            <h5 className="fw-bold mb-2">Services Info</h5>
            <p className="text-muted">View and manage all services</p>
          </div>
        </div>
        <div
          className="col-12 col-md-6 col-lg-3"
          onClick={() => navigate("/admin/ratings-info")}
          style={{ cursor: "pointer" }}
        >
          <div className="card shadow h-100 text-center p-4">
            <h5 className="fw-bold mb-2">Service Provider Ratings</h5>
            <p className="text-muted">View all ratings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;