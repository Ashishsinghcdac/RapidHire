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

  if (loading) return <p>Loading ratings...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
// ...existing code...
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Service Provider Name</th>
              <th>Service Name</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {ratings && ratings.length > 0 ? (
              ratings.map((rating) => (
                <tr key={rating.id}>
                  <td>{rating.id}</td>
                  <td>{rating.serviceProviderName}</td>
                  <td>{rating.serviceName}</td>
                  <td>{rating.rating}</td>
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
// ...existing code...
  );
};

export default AdminRatingInfo;