import React, { useEffect, useState } from "react";
import { getCurrentUserName } from "../authentication/auth"; // adjust path if needed

const getRole = () => localStorage.getItem("role");

const Navbar = () => {
  const [role, setRole] = useState(getRole());
  const [name, setName] = useState(getCurrentUserName());

  useEffect(() => {
    const handleStorage = () => {
      setRole(getRole());
      setName(getCurrentUserName());
    };
    window.addEventListener("storage", handleStorage);
    window.addEventListener("roleChanged", handleStorage);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("roleChanged", handleStorage);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    window.dispatchEvent(new Event("roleChanged"));
    setRole(null);
    setName(null);
    window.location.href = "/login";
  };

  return (
    <nav
      className="navbar navbar-expand-lg fixed-top shadow"
      style={{
        background: "linear-gradient(90deg, #4B3BB6 0%, #FFD600 100%)",
        minHeight: 64,
        borderBottom: "2px solid #FFD600",
        boxShadow: "0 2px 12px rgba(44,62,80,0.07)",
        zIndex: 1051,
      }}
    >
      <div className="container-fluid">
        <a className="navbar-brand d-flex align-items-center" href="/" style={{ color: "#fff" }}>
          <span
            className="fw-bold fs-4"
            style={{
              letterSpacing: 2,
              color: "#FFD600",
              textShadow: "1px 1px 8px #4B3BB6",
            }}
          >
            <i className="bi bi-lightning-charge-fill me-2" style={{ color: "#FFD600", fontSize: 28 }}></i>
            RAPID HIRE
          </span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ border: "none", color: "#FFD600" }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <a
                className="nav-link fw-semibold"
                href="/"
                style={{
                  color: "#000000",
                  background: "#B3A3CF",
                  fontWeight: 600,
                  fontSize: 17,
                  marginRight: 12,
                  borderRadius: 8,
                  padding: "6px 18px",
                  marginTop: 2,
                  marginBottom: 2,
                  transition: "background 0.2s, color 0.2s",
                  boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                  border: "none",
                }}
              >
                Home
              </a>
            </li>
            {role === "ADMIN" ? (
              <>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="/admin"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                  >
                    AdminDashboard
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="#"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      cursor: "pointer",
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                    onClick={e => {
                      e.preventDefault();
                      handleLogout();
                    }}
                  >
                    Logout
                  </a>
                </li>
              </>
            ) : role === "SERVICE_PROVIDER" ? (
              <>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="/service-provider"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                  >
                    SP Dashboard
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="#"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      cursor: "pointer",
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                    onClick={e => {
                      e.preventDefault();
                      handleLogout();
                    }}
                  >
                    Logout
                  </a>
                </li>
              </>
            ) : role ? (
              <>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="/profile"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                  >
                    MyProfile
                  </a>
                </li>
                <li className="nav-item d-flex align-items-center">
                  <span
                    className="nav-link fw-semibold"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      cursor: "default",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                  >
                    <i className="bi bi-person-circle me-1"></i>
                    Hi, {name}
                  </span>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="#"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      cursor: "pointer",
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                    onClick={e => {
                      e.preventDefault();
                      handleLogout();
                    }}
                  >
                    Logout
                  </a>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="/login"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                  >
                    Login
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="/register"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                  >
                    Register
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="/aboutus"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                  >
                    AboutUs
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold"
                    href="/contactus"
                    style={{
                      color: "#000000",
                      background: "#B3A3CF",
                      fontWeight: 600,
                      fontSize: 17,
                      marginRight: 12,
                      borderRadius: 8,
                      padding: "6px 18px",
                      marginTop: 2,
                      marginBottom: 2,
                      transition: "background 0.2s, color 0.2s",
                      boxShadow: "0 2px 8px rgba(44,62,80,0.07)",
                    }}
                  >
                    ContactUs
                  </a>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;