import React, { useEffect, useState } from "react";
import {
  getAllServices1,
  insertService,
  deleteService,
  updateService,
} from "../components/authentication/user-service";
import { toast } from "react-toastify";

const AdminServiceInfo = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    basePrice: "",
  });
  const [editId, setEditId] = useState(null);
  const [editService, setEditService] = useState({
    name: "",
    description: "",
    basePrice: "",
  });

  // Fetch all services
  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllServices1();
      setServices(data);
    } catch (err) {
      setError("Failed to load services.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Handle input changes for new service
  const handleNewChange = (e) => {
    setNewService({ ...newService, [e.target.name]: e.target.value });
  };

  // Handle input changes for edit service
  const handleEditChange = (e) => {
    setEditService({ ...editService, [e.target.name]: e.target.value });
  };

  // Insert new service
  const handleInsert = async (e) => {
    e.preventDefault();
    try {
      await insertService(newService);
      setNewService({ name: "", description: "", basePrice: "" });
      fetchServices();
      toast.success("Service inserted successfully.");
    } catch {
      setError("Failed to insert service.");
    }
  };

  // Delete service
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try {
      await deleteService(id);
      fetchServices();
      toast.success("Service deleted successfully.");
    } catch {
      setError("Failed to delete service.");
    }
  };

  // Start editing a service
  const startEdit = (service) => {
    setEditId(service.id);
    setEditService({
      name: service.name,
      description: service.description,
      basePrice: service.basePrice,
    });
  };

  // Save edited service
  const handleUpdate = async (id) => {
    try {
      await updateService(id, editService);
      setEditId(null);
      fetchServices();
      toast.success("Service updated successfully.");
    } catch {
      setError("Failed to update service.");
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditId(null);
    setEditService({ name: "", description: "", basePrice: "" });
  };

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
          <i className="bi bi-gear-fill me-2" style={{ color: "#4B3BB6" }}></i>
          All Services
        </h3>
        <span className="badge bg-light text-dark fs-6 px-3 py-2 shadow-sm">
          Total: {services.length}
        </span>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle shadow-sm" style={{ borderRadius: 12, overflow: "hidden" }}>
          <thead className="table-light">
            <tr>
              <th>
                <i className="bi bi-hash"></i> ID
              </th>
              <th>
                <i className="bi bi-card-text"></i> Name
              </th>
              <th>
                <i className="bi bi-info-circle"></i> Description
              </th>
              <th>
                <i className="bi bi-currency-rupee"></i> Base Price
              </th>
              <th>
                <i className="bi bi-tools"></i> Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center">
                  <div className="spinner-border text-primary"></div>
                </td>
              </tr>
            ) : services && services.length > 0 ? (
              services.map((service) =>
                editId === service.id ? (
                  <tr key={service.id}>
                    <td>{service.id}</td>
                    <td>
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={editService.name}
                        onChange={handleEditChange}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="form-control"
                        name="description"
                        value={editService.description}
                        onChange={handleEditChange}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        name="basePrice"
                        value={editService.basePrice}
                        onChange={handleEditChange}
                      />
                    </td>
                    <td>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => handleUpdate(service.id)}
                      >
                        <i className="bi bi-check-lg"></i> Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={cancelEdit}
                      >
                        <i className="bi bi-x-lg"></i> Cancel
                      </button>
                    </td>
                  </tr>
                ) : (
                  <tr key={service.id}>
                    <td>{service.id}</td>
                    <td>{service.name}</td>
                    <td>{service.description}</td>
                    <td>
                      <span className="fw-semibold" style={{ color: "#388e3c" }}>
                        ₹ {service.basePrice}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => startEdit(service)}
                        title="Update"
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(service.id)}
                        title="Delete"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                )
              )
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No services found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <form className="mt-4 card shadow-sm p-4" onSubmit={handleInsert} style={{ borderRadius: 14, background: "#fff" }}>
        <h5 className="mb-3 fw-bold">
          <i className="bi bi-plus-circle me-2" style={{ color: "#388e3c" }}></i>
          Insert New Service
        </h5>
        <div className="row g-3 align-items-end">
          <div className="col-md-4">
            <label className="form-label fw-semibold">Service Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={newService.name}
              onChange={handleNewChange}
              placeholder="Service Name"
              required
              style={{ borderRadius: 8, background: "#f8f9fa" }}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">Description</label>
            <input
              type="text"
              className="form-control"
              name="description"
              value={newService.description}
              onChange={handleNewChange}
              placeholder="Description"
              required
              style={{ borderRadius: 8, background: "#f8f9fa" }}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label fw-semibold">Base Price</label>
            <input
              type="number"
              className="form-control"
              name="basePrice"
              value={newService.basePrice}
              onChange={handleNewChange}
              placeholder="Base Price"
              required
              min="0"
              step="0.01"
              style={{ borderRadius: 8, background: "#f8f9fa" }}
            />
          </div>
          <div className="col-12 d-flex justify-content-center mt-2">
            <button
              type="submit"
              className="btn btn-success"
              style={{ whiteSpace: "nowrap", minWidth: 130 }}
            >
              <i className="bi bi-plus-lg"></i> Insert
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AdminServiceInfo;