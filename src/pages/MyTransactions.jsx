import React, { useEffect, useState } from "react";
import { getTransactionHistory } from "../components/authentication/user-service";
import { Spinner } from "react-bootstrap";

const MyTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTransactionHistory()
      .then((data) => setTransactions(data))
      .finally(() => setLoading(false));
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
      <h2 className="fw-bold mb-5 text-center" style={{ letterSpacing: 1.5 }}>
        <i className="bi bi-receipt me-2" style={{ color: "#4B3BB6" }}></i>
        My Transactions
      </h2>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle shadow-sm" style={{ borderRadius: 12, overflow: "hidden", background: "#fff" }}>
          <thead style={{ background: "linear-gradient(90deg, #4B3BB6 0%, #FFD600 100%)", color: "#fff" }}>
            <tr>
              <th>Amount (₹)</th>
              <th>Type</th>
              <th>Description</th>
              <th>Booking ID</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="text-center py-4">
                  <Spinner animation="border" variant="primary" />
                </td>
              </tr>
            ) : transactions.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-muted py-4">
                  No transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((txn, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-success" style={{ fontSize: 17 }}>
                    {txn.amount}
                  </td>
                  <td>
                    <span
                      className={`badge rounded-pill px-3 py-2 fw-semibold`}
                      style={{
                       backgroundColor:  "#ece4fcff",
                        color: "#000000",
                        fontSize: 15,
                        letterSpacing: 1,
                      }}
                    >
                      {txn.transactionType}
                    </span>
                  </td>
                  <td>{txn.description}</td>
                  <td>{txn.bookingId || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTransactions;