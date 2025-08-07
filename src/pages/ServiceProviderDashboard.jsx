import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getWalletBalance, getMyRatings } from "../components/authentication/user-service";

const ServiceProviderDashboard = () => {
  const [wallet, setWallet] = useState(null);
  const [rating, setRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        const [walletData, ratingData] = await Promise.all([
          getWalletBalance(),
          getMyRatings(),
        ]);
        setWallet(walletData.balance ?? walletData);
        setRating(ratingData.rating ?? ratingData);
      } catch (err) {
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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
        <i className="bi bi-person-badge-fill me-2" style={{ color: "#4B3BB6" }}></i>
        Service Provider Dashboard
      </h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row justify-content-center mb-4 g-4">
        <div className="col-12 col-md-5">
          <div
            className="card shadow text-center p-4 h-100"
            style={{
              borderRadius: 18,
              border: "none",
              background: "#fff",
              boxShadow: "0 4px 24px rgba(44,62,80,0.08)",
            }}
          >
            <div className="d-flex align-items-center justify-content-center mb-2">
              <div
                style={{
                  background: "#e3f2fd",
                  borderRadius: "50%",
                  width: 54,
                  height: 54,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                  boxShadow: "0 2px 8px #e0e0e0",
                }}
              >
                <i className="bi bi-wallet2" style={{ fontSize: 28, color: "#388e3c" }}></i>
              </div>
              <h5 className="fw-bold mb-0" style={{ color: "#232526" }}>Wallet Balance</h5>
            </div>
            <div style={{ fontSize: 32, color: "#388e3c", fontWeight: 700 }}>
              ₹ {wallet !== null ? wallet : (loading ? "..." : "0")}
            </div>
          </div>
        </div>
        <div className="col-12 col-md-5">
          <div
            className="card shadow text-center p-4 h-100"
            style={{
              borderRadius: 18,
              border: "none",
              background: "#fff",
              boxShadow: "0 4px 24px rgba(44,62,80,0.08)",
            }}
          >
            <div className="d-flex align-items-center justify-content-center mb-2">
              <div
                style={{
                  background: "#fffde7",
                  borderRadius: "50%",
                  width: 54,
                  height: 54,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                  boxShadow: "0 2px 8px #e0e0e0",
                }}
              >
                <i className="bi bi-star-fill" style={{ fontSize: 28, color: "#FFD600" }}></i>
              </div>
              <h5 className="fw-bold mb-0" style={{ color: "#232526" }}>Current Rating</h5>
            </div>
            <div style={{ fontSize: 32, color: "#fbc02d", fontWeight: 700 }}>
              {rating !== null ? rating : (loading ? "..." : "N/A")}
              <span style={{ fontSize: 22, color: "#fbc02d", marginLeft: 8 }}>★</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="card shadow text-center p-4 mx-auto mt-4"
        style={{
          maxWidth: 420,
          cursor: "pointer",
          background: "#e3f2fd",
          borderRadius: 18,
          border: "none",
          transition: "box-shadow 0.2s, transform 0.2s",
        }}
        onClick={() => navigate("/sp/my-bookings")}
        onMouseOver={e => {
          e.currentTarget.style.transform = "translateY(-4px) scale(1.03)";
          e.currentTarget.style.boxShadow = "0 8px 32px rgba(44,62,80,0.13)";
        }}
        onMouseOut={e => {
          e.currentTarget.style.transform = "";
          e.currentTarget.style.boxShadow = "";
        }}
      >
        <div className="d-flex align-items-center justify-content-center mb-2">
          <div
            style={{
              background: "#fff",
              borderRadius: "50%",
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 10,
              boxShadow: "0 2px 8px #e0e0e0",
            }}
          >
            <i className="bi bi-journal-check" style={{ fontSize: 24, color: "#4B3BB6" }}></i>
          </div>
          <h5 className="fw-bold mb-0" style={{ color: "#232526" }}>My Bookings</h5>
        </div>
        <div className="text-muted mt-2" style={{ fontSize: 15 }}>
          Click to view your bookings
        </div>
      </div>
    </div>
  );
};

export default ServiceProviderDashboard;