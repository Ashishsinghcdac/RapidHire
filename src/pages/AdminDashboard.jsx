import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getWalletBalance } from "../components/authentication/user-service";

// Make sure you have Bootstrap Icons or similar in your project for the icons to show

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [wallet, setWallet] = useState(null);
  const [loadingWallet, setLoadingWallet] = useState(true);

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        setLoadingWallet(true);
        const data = await getWalletBalance();
        setWallet(data.balance ?? data);
      } catch {
        setWallet("N/A");
      } finally {
        setLoadingWallet(false);
      }
    };
    fetchWallet();
  }, []);

  const cards = [
    {
      title: "User Info",
      desc: "View and manage all users",
      icon: "bi-people-fill",
      color: "#4B3BB6",
      onClick: () => navigate("/admin/user-info"),
    },
    {
      title: "Booking Info",
      desc: "View and manage all bookings",
      icon: "bi-calendar2-check-fill",
      color: "#388e3c",
      onClick: () => navigate("/admin/booking-info"),
    },
    {
      title: "Services Info",
      desc: "View and manage all services",
      icon: "bi-gear-fill",
      color: "#ff9800",
      onClick: () => navigate("/admin/services-info"),
    },
    {
      title: "Service Provider Ratings",
      desc: "View all ratings",
      icon: "bi-star-fill",
      color: "#FFD600",
      onClick: () => navigate("/admin/ratings-info"),
    },
  ];

  return (
    <div
      className="container py-5"
      style={{
        minHeight: "80vh",
        background: "linear-gradient(120deg, #e0e7ff 0%, #f5f7fa 100%)",
      }}
    >
      <div className="d-flex justify-content-end align-items-center mb-4">
        <div
          className="card shadow text-end px-4 py-3"
          style={{
            minWidth: 220,
            background: "#fff",
            border: "1.5px solid #e0e0e0",
            borderRadius: 14,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: "0 4px 24px rgba(44,62,80,0.08)",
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
      <h2 className="mb-5 fw-bold text-center" style={{ letterSpacing: 1.5 }}>
        Admin Dashboard
      </h2>
      <div className="row g-4 justify-content-center">
        {cards.map((card, idx) => (
          <div className="col-12 col-sm-6 col-lg-3 d-flex" key={card.title}>
            <div
              className="card shadow h-100 text-center p-4 flex-fill dashboard-card"
              style={{
                cursor: "pointer",
                minHeight: 190,
                border: "none",
                borderRadius: 18,
                transition: "transform 0.2s, box-shadow 0.2s",
                background: "#fff",
              }}
              onClick={card.onClick}
              onMouseOver={e => {
                e.currentTarget.style.transform = "translateY(-6px) scale(1.03)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(44,62,80,0.13)";
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <div
                className="d-flex align-items-center justify-content-center mb-3"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "#f6f7fa",
                  margin: "0 auto",
                  boxShadow: "0 2px 8px #e0e0e0",
                }}
              >
                <i
                  className={`bi ${card.icon}`}
                  style={{
                    fontSize: 28,
                    color: card.color,
                  }}
                ></i>
              </div>
              <h5 className="fw-bold mb-2" style={{ color: "#232526" }}>
                {card.title}
              </h5>
              <p className="text-muted mb-0" style={{ fontSize: 15 }}>
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;