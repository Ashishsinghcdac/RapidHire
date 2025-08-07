import React, { useEffect, useState } from "react";
import { getAllRatings } from "../components/authentication/user-service";

const AdminRatingInfo = () => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getAllRatings();
        setRatings(data);
      } catch (err) {
        setError("Failed to load ratings.");
      } finally {
        setLoading(false);
      }
    };
    fetchRatings();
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
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h3 className="fw-bold mb-0" style={{ letterSpacing: 1.2 }}>
          <i className="bi bi-star-fill me-2" style={{ color: "#FFD600" }}></i>
          Service Provider Ratings
        </h3>
        <span className="badge bg-light text-dark fs-6 px-3 py-2 shadow-sm">
          Total: {ratings.length}
        </span>
      </div>
      {loading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: 200 }}>
          <div className="spinner-border text-primary" role="status"></div>
          <span className="ms-3">Loading ratings...</span>
        </div>
      ) : error ? (
        <div className="alert alert-danger py-2 mb-3">{error}</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle shadow-sm" style={{ borderRadius: 12, overflow: "hidden" }}>
            <thead className="table-light">
              <tr>
                <th>
                  <i className="bi bi-hash"></i> ID
                </th>
                <th>
                  <i className="bi bi-person-badge"></i> Service Provider Name
                </th>
                <th>
                  <i className="bi bi-briefcase"></i> Service Name
                </th>
                <th>
                  <i className="bi bi-star-fill"></i> Rating
                </th>
              </tr>
            </thead>
            <tbody>
              {ratings && ratings.length > 0 ? (
                ratings.map((rating) => (
                  <tr key={rating.id}>
                    <td>{rating.id}</td>
                    <td>{rating.serviceProviderName}</td>
                    <td>{rating.serviceName}</td>
                    <td>
                      <span style={{ color: "#FFD600", fontWeight: 600 }}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i}>{i < Math.round(rating.rating) ? "★" : "☆"}</span>
                        ))}
                        <span className="ms-1 text-dark">{rating.rating}</span>
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">
                    No ratings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminRatingInfo;