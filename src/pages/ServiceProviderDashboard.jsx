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
        setWallet(walletData.balance ?? walletData); // handle both {balance: x} or just x
        setRating(ratingData.rating ?? ratingData);   // handle both {rating: x} or just x
      } catch (err) {
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold text-center">Service Provider Dashboard</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row justify-content-center mb-4">
        <div className="col-12 col-md-5 mb-3 mb-md-0">
          <div className="card shadow text-center p-4">
            <h5 className="fw-bold mb-2">Wallet Balance</h5>
            <div style={{ fontSize: 32, color: "#388e3c" }}>
              ₹ {wallet !== null ? wallet : (loading ? "..." : "0")}
            </div>
          </div>
        </div>
        <div className="col-12 col-md-5">
          <div className="card shadow text-center p-4">
            <h5 className="fw-bold mb-2">Current Rating</h5>
            <div style={{ fontSize: 32, color: "#fbc02d" }}>
              {rating !== null ? rating : (loading ? "..." : "N/A")}
              <span style={{ fontSize: 22, color: "#fbc02d", marginLeft: 8 }}>★</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="card shadow text-center p-4 mx-auto"
        style={{ maxWidth: 400, cursor: "pointer", background: "#e3f2fd" }}
        onClick={() => navigate("/sp/my-bookings")}
      >
        <h5 className="fw-bold mb-0">My Bookings</h5>
        <div className="text-muted mt-2">Click to view your bookings</div>
      </div>
    </div>
  );
};

export default ServiceProviderDashboard;