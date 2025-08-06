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
    <div className="container py-5">
      <div className="row justify-content-center g-4">
        {/* Profile Card */}
        <div className="col-12 col-lg-4">
          <div className="card shadow p-4 text-center h-100">
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                background: "#4B3BB6",
                color: "#fff",
                fontSize: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem auto",
                fontWeight: 700,
                boxShadow: "0 4px 16px rgba(75,59,182,0.12)",
              }}
            >
              {getInitial(user.name)}
            </div>
            <h4 className="fw-bold mb-1">{user.name}</h4>
            <div className="text-muted mb-1">{user.email}</div>
            <div className="mb-2">{user.phone}</div>
            <div className="mt-3">
              <span className="fw-semibold text-success">
                Wallet Balance: ₹ {wallet !== null ? wallet : "..."}
              </span>
            </div>
          </div>
        </div>

        {/* Bookings Card */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card shadow p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center"
            style={{ cursor: "pointer", transition: "0.2s" }}
            onClick={() => navigate("/my-bookings")}
          >
            <div
              style={{
                background: "#e3e0f7",
                borderRadius: "50%",
                width: 56,
                height: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
              }}
            >
              <i className="bi bi-journal-check" style={{ fontSize: 28, color: "#4B3BB6" }}></i>
            </div>
            <h5 className="fw-bold mb-1">My Bookings</h5>
            <span className="text-muted small">View your past & current bookings</span>
          </div>
        </div>

        {/* Wallet Topup Card */}
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card shadow p-4 h-100 text-center d-flex flex-column justify-content-between">
            <div className="d-flex flex-column align-items-center">
              <div
                style={{
                  background: "#e3e0f7",
                  borderRadius: "50%",
                  width: 56,
                  height: 56,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                }}
              >
                <i className="bi bi-wallet2" style={{ fontSize: 28, color: "#4B3BB6" }}></i>
              </div>
              <h5 className="fw-bold mb-3">Wallet Topup</h5>
              <input
                type="number"
                className="form-control mb-3"
                placeholder="Enter amount"
                value={topupAmount}
                onChange={(e) => setTopupAmount(e.target.value)}
              />
            </div>
            <button
              className="btn mt-auto"
              style={{
                backgroundColor: "#4B3BB6",
                color: "#fff",
                fontWeight: "600",
              }}
              onClick={handleTopup}
            >
              Top Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
