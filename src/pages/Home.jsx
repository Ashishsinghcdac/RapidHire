import React, { useEffect, useState } from "react";
import { getAllServices, getAllSPAndRatings, bookService, getWalletBalance } from "../components/authentication/user-service";
import homepage_image from "../assets/images/homepage_image.png";
import { toast } from "react-toastify";

// Imported service-specific images
import AC_service_image from "../assets/images/AC_service.png";
import pest from "../assets/images/pest.jpg";
import plumbing from "../assets/images/plumbing.avif";
import haircut from "../assets/images/haircut.webp";
import cleaning from "../assets/images/cleaning.webp";
import RO from "../assets/images/RO.png";
import spa from "../assets/images/spa.avif";
import car_wash from "../assets/images/car_wash.jpg";

import "./home.css";

const serviceImageMap = {
  "AC Service": AC_service_image,
  "RO Service": RO,
  "Men's Salon Services": haircut,
  "Cleaning services": cleaning,
  "Pest control": pest,
  "Plumbing": plumbing,
  "Spa Services": spa,
  "Car Wash": car_wash,
};

const Home = () => {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [spList, setSpList] = useState([]);
  const [loadingSP, setLoadingSP] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [wallet, setWallet] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getAllServices();
        setServices(data);
      } catch {
        setServices([]);
      }
    };
    fetchServices();
  }, []);

  useEffect(() => {
    // Fetch wallet balance on mount and after booking
    const fetchWallet = async () => {
      try {
        const data = await getWalletBalance();
        setWallet(data.balance ?? data);
      } catch {
        setWallet(null);
      }
    };
    fetchWallet();
  }, [bookingSuccess]);

  // Open modal and fetch SPs for the selected service
  const handleShowDetails = async (service) => {
    setSelectedService(service);
    setShowModal(true);
    setLoadingSP(true);
    setBookingSuccess("");
    setBookingError("");
    try {
      const allSPs = await getAllSPAndRatings();
      // Filter SPs for this service
      const filteredSPs = allSPs.filter(
        (sp) => sp.serviceName === service.name
      );
      setSpList(filteredSPs);
    } catch {
      setSpList([]);
    } finally {
      setLoadingSP(false);
    }
  };

  // Book service
  const handleBook = async (spId) => {
    const role = localStorage.getItem("role");
    if (!role) {
      toast.info("Please login to book a service.");
      window.location.href = "/login";
      return;
    }
    const selectedSP = spList.find((sp) => sp.id === spId);
    if (selectedSP && wallet !== null && Number(selectedSP.price) > Number(wallet)) {
      toast.error("Insufficient wallet balance");
      return;
    }
    setBookingLoading(true);
    setBookingSuccess("");
    setBookingError("");
    setBookingId(spId);
    try {
      await bookService(spId);
      setBookingSuccess("Booking successful!");
      toast.success("Booking successful!");
    } catch {
      setBookingError("Booking failed. Please try again.");
    } finally {
      setBookingLoading(false);
      setBookingId(null);
    }
  };

  // Modal close handler
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedService(null);
    setSpList([]);
    setBookingSuccess("");
    setBookingError("");
  };

  return (
    <div>
      {/* Hero Banner */}
      <div
        style={{
          minHeight: "80vh",
          width: "100%",
          background: `url(${homepage_image}) center/cover no-repeat`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          textAlign: "center",
          padding: "2rem",
          borderRadius: 16,
        }}
      >

        <a
          href="#services"
          className="btn btn-lg px-5 shadow"
          style={{
            background: "linear-gradient(90deg, #FFD600 0%, #fffde7 100%)",
            color: "#4B3BB6",
            alignSelf: "flex-start",
            fontWeight: 700,
            fontSize: 20,
            border: "none",
            borderRadius: 8,
            letterSpacing: 1,
            boxShadow: "0 4px 24px rgba(44,62,80,0.10)",
          }}
        >
          Explore Services
        </a>
      </div>
      {/* SERVICES SECTION */}
      <section id="services" className="container py-5">
        <h2 className="fw-bold text-center mb-5" style={{ letterSpacing: 1.2 }}>
          <i className="bi bi-stars me-2" style={{ color: "#FFD600" }}></i>
          Our Popular Services
        </h2>
        <div className="row g-4">
          {services.length > 0 ? (
            services.map((service) => (
              <div className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex" key={service.id}>
                <div
                  className="card service-card shadow-sm flex-fill h-100 border-0 rounded-4 d-flex flex-column"
                  style={{
                    transition: "box-shadow 0.2s, transform 0.2s",
                    cursor: "pointer",
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.transform = "translateY(-6px) scale(1.03)";
                    e.currentTarget.style.boxShadow = "0 8px 32px rgba(44,62,80,0.13)";
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.transform = "";
                    e.currentTarget.style.boxShadow = "";
                  }}
                >
                  <div className="service-img-wrapper" style={{ flex: 1, minHeight: 220, background: "#f6f7fa", borderRadius: "1rem 1rem 0 0" }}>
                    <img
                      src={serviceImageMap[service.name] || "/assets/service-placeholder.jpg"}
                      alt={service.name}
                      className="service-img-full"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        padding: 10,
                        borderRadius: "1rem 1rem 0 0",
                      }}
                    />
                  </div>
                  <div className="card-body d-flex flex-column justify-content-between">
                    <h5 className="card-title fw-semibold" style={{ color: "#4B3BB6" }}>
                      <i className="bi bi-gear-fill me-2" style={{ color: "#FFD600" }}></i>
                      {service.name}
                    </h5>
                    <p className="card-text text-muted" style={{ minHeight: 48 }}>
                      {service.description?.slice(0, 80) || "Professional and reliable service."}
                    </p>
                    <button
                      className="btn mt-auto"
                      style={{
                        background: "linear-gradient(90deg, #4B3BB6 0%, #6C63FF 100%)",
                        color: "#fff",
                        border: "none",
                        fontWeight: 600,
                        borderRadius: 8,
                        letterSpacing: 1,
                        fontSize: 16,
                        boxShadow: "0 2px 8px #e0e0e0",
                      }}
                      onClick={() => handleShowDetails(service)}
                    >
                      Show Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <div className="alert alert-info" role="alert">
                No services available at the moment.
              </div>
            </div>
          )}
        </div>
      </section>

      {/* MODAL FOR SERVICE PROVIDERS */}
      {showModal && (
        <div
          className="modal fade show"
          style={{
            display: "block",
            background: "rgba(0,0,0,0.5)",
            zIndex: 1050,
          }}
          tabIndex="-1"
          role="dialog"
        >
          <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div className="modal-content rounded-4">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-person-badge me-2" style={{ color: "#4B3BB6" }}></i>
                  {selectedService?.name} - Service Providers
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={handleCloseModal}
                ></button>
              </div>
              <div className="modal-body">
                {loadingSP ? (
                  <div className="text-center py-4">
                    <div className="spinner-border text-primary" role="status"></div>
                  </div>
                ) : spList.length > 0 ? (
                  <div className="list-group">
                    {spList.map((sp) => (
                      <div
                        key={sp.id}
                        className="list-group-item d-flex align-items-center justify-content-between flex-wrap"
                        style={{
                          border: "none",
                          borderBottom: "1px solid #eee",
                          background: "#f8f9fa",
                          borderRadius: 10,
                          marginBottom: 8,
                          boxShadow: "0 2px 8px #e0e0e0",
                        }}
                      >
                        <div>
                          <span className="fw-bold" style={{ color: "#4B3BB6" }}>
                            <i className="bi bi-person-circle me-1"></i>
                            {sp.serviceProviderName}
                          </span>
                          <span className="text-muted ms-2" style={{ fontSize: 15 }}>
                            ({sp.serviceName})
                          </span>
                          <span className="ms-3" style={{ color: "#388e3c", fontWeight: 600 }}>
                            ₹ {sp.price}
                          </span>
                        </div>
                        <div className="d-flex align-items-center">
                          <span
                            className="badge rounded-pill"
                            style={{
                              background: "#fbc02d",
                              color: "#222",
                              fontSize: 18,
                              marginRight: 12,
                              minWidth: 60,
                            }}
                          >
                            <span style={{ fontWeight: 600 }}>{sp.rating}</span>
                            <span style={{ color: "#fbc02d", fontSize: 20, marginLeft: 4 }}>★</span>
                          </span>
                          <button
                            className="btn btn-success"
                            disabled={bookingLoading}
                            onClick={() => handleBook(sp.id)}
                            style={{
                              fontWeight: 600,
                              letterSpacing: 1,
                              borderRadius: 6,
                              fontSize: 16,
                              minWidth: 90,
                            }}
                          >
                            {bookingLoading && bookingId === sp.id ? (
                              <span className="spinner-border spinner-border-sm"></span>
                            ) : (
                              "Book"
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="alert alert-warning text-center">
                    No service providers available for this service.
                  </div>
                )}
                {bookingSuccess && (
                  <div className="alert alert-success mt-3">{bookingSuccess}</div>
                )}
                {bookingError && (
                  <div className="alert alert-danger mt-3">{bookingError}</div>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;