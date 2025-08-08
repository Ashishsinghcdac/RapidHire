import React, { useEffect, useState } from "react";
import { getWalletBalance } from "../components/authentication/user-service";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const MyProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: localStorage.getItem("name") || "",
    email: localStorage.getItem("email") || "",
    phone: localStorage.getItem("phone") || "",
  });
  const [wallet, setWallet] = useState(null);
  const [topupAmount, setTopupAmount] = useState("");

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const data = await getWalletBalance();
        setWallet(data.balance ?? data);
      } catch {
        setWallet("N/A");
      }
    };
    fetchWallet();
  }, []);

  const handleTopup = () => {
    if (!topupAmount || isNaN(topupAmount) || Number(topupAmount) <= 0) {
      toast.error("Enter a valid amount");
      return;
    }
    setWallet((prev) => Number(prev) + Number(topupAmount));
    setTopupAmount("");
    toast.success("Wallet topped up!");
  };

  const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "?");

  return (
    <div
      className="container py-5"
      style={{
        minHeight: "80vh",
        background: "linear-gradient(120deg, #e0e7ff 0%, #f5f7fa 100%)",
        borderRadius: 16,
      }}
    >
      <h2 className="fw-bold mb-5 text-center" style={{ letterSpacing: 1.5 }}>
        <i className="bi bi-person-circle me-2" style={{ color: "#4B3BB6" }}></i>
        My Profile
      </h2>
      <div className="row justify-content-center g-4">
        {/* Profile Card */}
        <div className="col-12 col-lg-4">
          <div
            className="card shadow p-4 text-center h-100"
            style={{
              borderRadius: 18,
              border: "none",
              background: "#fff",
              boxShadow: "0 4px 24px rgba(44,62,80,0.08)",
              transition: "box-shadow 0.2s, transform 0.2s",
            }}
          >
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #4B3BB6 60%, #6C63FF 100%)",
                color: "#fff",
                fontSize: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.2rem auto",
                fontWeight: 700,
                boxShadow: "0 4px 16px rgba(75,59,182,0.13)",
                border: "4px solid #fff",
              }}
            >
              {getInitial(user.name)}
            </div>
            <h4 className="fw-bold mb-1" style={{ color: "#232526" }}>{user.name}</h4>
            <div className="text-muted mb-1" style={{ fontSize: 16 }}>
              <i className="bi bi-envelope me-1"></i>
              {user.email}
            </div>
            <div className="mb-2" style={{ fontSize: 16 }}>
              <i className="bi bi-telephone me-1"></i>
              {user.phone}
            </div>
            <div className="mt-3">
              <span className="fw-semibold text-success" style={{ fontSize: 18 }}>
                <i className="bi bi-wallet2 me-1"></i>
                Wallet Balance: ₹ {wallet !== null ? wallet : "..."}
              </span>
            </div>
          </div>
        </div>

        {/* Bookings Card */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card shadow p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center"
            style={{
              borderRadius: 18,
              border: "none",
              background: "#f5f7fa",
              cursor: "pointer",
              transition: "box-shadow 0.2s, transform 0.2s",
            }}
            onClick={() => navigate("/my-bookings")}
            onMouseOver={e => {
              e.currentTarget.style.transform = "translateY(-4px) scale(1.03)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(44,62,80,0.13)";
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.boxShadow = "";
            }}
          >
            <div
              style={{
                background: "#e3e0f7",
                borderRadius: "50%",
                width: 60,
                height: 60,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 14,
                boxShadow: "0 2px 8px #e0e0e0",
              }}
            >
              <i className="bi bi-journal-check" style={{ fontSize: 30, color: "#4B3BB6" }}></i>
            </div>
            <h5 className="fw-bold mb-1" style={{ color: "#232526" }}>My Bookings</h5>
            <span className="text-muted small">View your past & current bookings</span>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card shadow p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center"
            style={{
              borderRadius: 18,
              border: "none",
              background: "#f5f7fa",
              cursor: "pointer",
              transition: "box-shadow 0.2s, transform 0.2s",
            }}
            onClick={() => navigate("/my-transactions")}
            onMouseOver={e => {
              e.currentTarget.style.transform = "translateY(-4px) scale(1.03)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(44,62,80,0.13)";
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.boxShadow = "";
            }}
          >
            <div
              style={{
                background: "#e3e0f7",
                borderRadius: "50%",
                width: 60,
                height: 60,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 14,
                boxShadow: "0 2px 8px #e0e0e0",
              }}
            >
              <i className="bi bi-receipt" style={{ fontSize: 30, color: "#4B3BB6" }}></i>
            </div>
            <h5 className="fw-bold mb-1" style={{ color: "#232526" }}>Transactions</h5>
            <span className="text-muted small">View your wallet transaction history</span>
          </div>
        </div>
        {/* Wallet Topup Card */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card shadow p-4 h-100 text-center d-flex flex-column justify-content-between"
            style={{
              borderRadius: 18,
              border: "none",
              background: "#fff",
              boxShadow: "0 4px 24px rgba(44,62,80,0.08)",
              transition: "box-shadow 0.2s, transform 0.2s",
            }}
          >
            <div className="d-flex flex-column align-items-center">
              <div
                style={{
                  background: "#e3e0f7",
                  borderRadius: "50%",
                  width: 60,
                  height: 60,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 14,
                  boxShadow: "0 2px 8px #e0e0e0",
                }}
              >
                <i className="bi bi-wallet2" style={{ fontSize: 30, color: "#4B3BB6" }}></i>
              </div>
              <h5 className="fw-bold mb-3" style={{ color: "#232526" }}>Wallet Topup</h5>
              <input
                type="number"
                className="form-control mb-3"
                placeholder="Enter amount"
                value={topupAmount}
                min="1"
                style={{ borderRadius: 8, background: "#f8f9fa", maxWidth: 180, margin: "0 auto" }}
                onChange={(e) => setTopupAmount(e.target.value)}
              />
            </div>
            <button
              className="btn mt-auto"
              style={{
                background: "linear-gradient(90deg, #4B3BB6 0%, #6C63FF 100%)",
                color: "#fff",
                fontWeight: "600",
                borderRadius: 6,
                letterSpacing: 1,
                fontSize: 16,
                boxShadow: "0 2px 8px #e0e0e0"
              }}
              onClick={handleTopup}
            >
              <i className="bi bi-plus-circle me-1"></i>
              Top Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;