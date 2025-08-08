import React, { useState } from "react";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    complaint: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you can add API call to submit complaint
  };

  return (
    <div
      className="container py-5"
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        className="row w-100 shadow-lg"
        style={{
          borderRadius: 18,
          background: "linear-gradient(120deg, #e0e7ff 0%, #f5f7fa 100%)",
          overflow: "hidden",
        }}
      >
        {/* Left: Address */}
        <div className="col-12 col-md-6 p-5 d-flex flex-column justify-content-center" style={{ background: "#fff" }}>
          <h3 className="fw-bold mb-4" style={{ color: "#4B3BB6" }}>
            <i className="bi bi-geo-alt-fill me-2" style={{ color: "#FFD600" }}></i>
            Headquarters
          </h3>
          <p className="mb-2" style={{ fontSize: 18 }}>
            Rapid Hire Pvt. Ltd.<br />
            2nd Floor, Tech Park,<br />
            Hinjewadi Phase 2,<br />
            Pune, Maharashtra 411057<br />
            India
          </p>
          <p className="mb-1" style={{ fontSize: 16 }}>
            <i className="bi bi-telephone me-2" style={{ color: "#4B3BB6" }}></i>
            +91 98765 43210
          </p>
          <p className="mb-1" style={{ fontSize: 16 }}>
            <i className="bi bi-envelope me-2" style={{ color: "#4B3BB6" }}></i>
            support@rapidhire.com
          </p>
          <div className="mt-4">
            <iframe
              title="Rapid Hire HQ"
              src="https://www.google.com/maps?q=Hinjewadi+Phase+2,+Pune&output=embed"
              width="100%"
              height="180"
              style={{ border: 0, borderRadius: 12 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
        {/* Right: Complaint Form */}
        <div className="col-12 col-md-6 p-5 bg-light d-flex flex-column justify-content-center">
          <h3 className="fw-bold mb-4" style={{ color: "#4B3BB6" }}>
            <i className="bi bi-chat-dots-fill me-2" style={{ color: "#FFD600" }}></i>
            Submit a Complaint
          </h3>
          {submitted ? (
            <div className="alert alert-success">
              Thank you for your feedback! Our team will get back to you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="name">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  style={{ borderRadius: 8 }}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  style={{ borderRadius: 8 }}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="complaint">
                  Complaint
                </label>
                <textarea
                  className="form-control"
                  id="complaint"
                  name="complaint"
                  rows={4}
                  value={form.complaint}
                  onChange={handleChange}
                  required
                  style={{ borderRadius: 8 }}
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn px-4 py-2"
                style={{
                  background: "linear-gradient(90deg, #4B3BB6 0%, #FFD600 100%)",
                  color: "#fff",
                  fontWeight: 600,
                  border: "none",
                  borderRadius: 8,
                  fontSize: 18,
                  boxShadow: "0 2px 8px #e0e0e0",
                  letterSpacing: 1,
                }}
              >
                Submit
              </button>
            </form>
          )}
        </div>
        </div>
    </div>
  );
};

export default ContactUs;