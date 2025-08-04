import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getWalletBalance } from "../components/authentication/user-service";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [wallet, setWallet] = useState(null);
  const [loadingWallet, setLoadingWallet] = useState(true);

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        setLoadingWallet(true);
        const data = await getWalletBalance();
        setWallet(data.balance ?? data); // handle both {balance: x} or just x
      } catch {
        setWallet("N/A");
      } finally {
        setLoadingWallet(false);
      }
    };
    fetchWallet();
  }, []);

  return (
    <div className="container py-5" style={{ minHeight: "80vh", position: "relative" }}>
      <div className="d-flex justify-content-end align-items-center mb-3">
        <div
          className="card shadow text-end px-4 py-3"
          style={{
            minWidth: 220,
            background: "#f5f7fa",
            border: "1.5px solid #e0e0e0",
            borderRadius: 12,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
        >
          <div className="fw-bold" style={{ fontSize: 16, color: "#232526" }}>
            Wallet Balance
          </div>
          <div style={{ fontSize: 28, color: "#388e3c", fontWeight: 700 }}>
            ₹ {loadingWallet ? "..." : wallet !== null ? wallet : "N/A"}
          </div>
        </div>
      </div>
      <h2 className="mb-4 fw-bold text-center">Admin Dashboard</h2>
      <div className="row g-4 justify-content-center">
        <div className="col-12 col-md-6 col-lg-3 d-flex">
          <div
            className="card shadow h-100 text-center p-4 flex-fill dashboard-card"
            style={{ cursor: "pointer", minHeight: 170 }}
            onClick={() => navigate("/admin/user-info")}
          >
            <h5 className="fw-bold mb-2">User Info</h5>
            <p className="text-muted">View and manage all users</p>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-3 d-flex">
          <div
            className="card shadow h-100 text-center p-4 flex-fill dashboard-card"
            style={{ cursor: "pointer", minHeight: 170 }}
            onClick={() => navigate("/admin/booking-info")}
          >
            <h5 className="fw-bold mb-2">Booking Info</h5>
            <p className="text-muted">View and manage all bookings</p>
          </div>
        </div>
        <div className="w-100 d-none d-lg-block"></div>
        <div className="col-12 col-md-6 col-lg-3 d-flex">
          <div
            className="card shadow h-100 text-center p-4 flex-fill dashboard-card"
            style={{ cursor: "pointer", minHeight: 170 }}
            onClick={() => navigate("/admin/services-info")}
          >
            <h5 className="fw-bold mb-2">Services Info</h5>
            <p className="text-muted">View and manage all services</p>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-3 d-flex">
          <div
            className="card shadow h-100 text-center p-4 flex-fill dashboard-card"
            style={{ cursor: "pointer", minHeight: 170 }}
            onClick={() => navigate("/admin/ratings-info")}
          >
            <h5 className="fw-bold mb-2">Service Provider Ratings</h5>
            <p className="text-muted">View all ratings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;