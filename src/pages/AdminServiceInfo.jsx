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
    <div className="container py-4">
      <h3 className="mb-4 fw-bold text-center">All Services</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Base Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services && services.length > 0 ? (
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
                        Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ) : (
                  <tr key={service.id}>
                    <td>{service.id}</td>
                    <td>{service.name}</td>
                    <td>{service.description}</td>
                    <td>{service.basePrice}</td>
                    <td>
                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => startEdit(service)}
                      >
                        Update
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(service.id)}
                      >
                        Delete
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
      <form className="mt-4" onSubmit={handleInsert}>
        <h5 className="mb-3">Insert New Service</h5>
        <div className="row g-2 align-items-end">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="name"
              value={newService.name}
              onChange={handleNewChange}
              placeholder="Service Name"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="description"
              value={newService.description}
              onChange={handleNewChange}
              placeholder="Description"
              required
            />
          </div>
          <div className="col-md-3">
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
            />
          </div>
          <div className="col-md-1">
            <button type="submit" className="btn btn-success w-100">
              Insert
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AdminServiceInfo;