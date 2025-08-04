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
      style={{ backgroundColor: "#c6c3d5" }}
    >
      <div className="container-fluid">
        <a className="navbar-brand d-flex align-items-center" href="/">
          <span className="fw-bold fs-5 text-dark">RAPID HIRE</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link fw-semibold text-dark" href="/">Home</a>
            </li>
            {role === "ADMIN" ? (
              <>
                <li className="nav-item">
                  <a className="nav-link fw-semibold text-dark" href="/admin">AdminDashboard</a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold text-dark"
                    href="#"
                    style={{ cursor: "pointer" }}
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
                  <a className="nav-link fw-semibold text-dark" href="/service-provider">SP Dashboard</a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold text-dark"
                    href="#"
                    style={{ cursor: "pointer" }}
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
                  <a className="nav-link fw-semibold text-dark" href="/profile">MyProfile</a>
                </li>
                <li className="nav-item d-flex align-items-center">
                  <span className="nav-link fw-semibold text-dark" style={{ cursor: "default" }}>
                    Hi, {name}
                  </span>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link fw-semibold text-dark"
                    href="#"
                    style={{ cursor: "pointer" }}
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
                  <a className="nav-link fw-semibold text-dark" href="/login">Login</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link fw-semibold text-dark" href="/register">Register</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link fw-semibold text-dark" href="/aboutus">AboutUs</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link fw-semibold text-dark" href="/contactus">ContactUs</a>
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