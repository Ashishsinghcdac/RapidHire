import React, { useEffect, useState } from "react";

const getRole = () => {
  return localStorage.getItem("role");
};

const Navbar = () => {
  const [role, setRole] = useState(getRole());

  useEffect(() => {
    const handleStorage = () => setRole(getRole());
    window.addEventListener("storage", handleStorage);
    window.addEventListener("roleChanged", handleStorage); // Listen for custom event
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("roleChanged", handleStorage);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    window.dispatchEvent(new Event("roleChanged"));
    setRole(null);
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
            ) : role ? (
              <>
                <li className="nav-item">
                  <a className="nav-link fw-semibold text-dark" href="/bookings">Bookings</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link fw-semibold text-dark" href="/aboutus">AboutUs</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link fw-semibold text-dark" href="/contactus">ContactUs</a>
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