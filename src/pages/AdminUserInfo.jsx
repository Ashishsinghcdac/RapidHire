import React, { useEffect, useState } from "react";
import { myAxios } from "../components/authentication/helper";
import { deleteUser } from "../components/authentication/user-service";
import { toast } from "react-toastify";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [allServices, setAllServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [serviceFilter, setServiceFilter] = useState("");

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");
        const token = localStorage.getItem("token");
        const response = await myAxios.get("/admin/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsers(response.data);
      } catch (err) {
        setError("Failed to load users.");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Fetch all services for filtering
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await myAxios.get("/admin/services", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setAllServices(response.data);
      } catch {
        setAllServices([]);
      }
    };
    fetchServices();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteUser(id);
      setUsers(users.filter((user) => user.id !== id));
      toast.success("User deleted successfully.");
    } catch (err) {
      setError("Failed to delete user.");
    }
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: 300 }}>
        <div className="spinner-border text-primary" role="status"></div>
        <span className="ms-3">Loading users...</span>
      </div>
    );

  const filteredUsers = users.filter((user) => {
    if (roleFilter === "ALL") return true;
    if (roleFilter === "USER") return user.role === "USER";
    if (roleFilter === "SERVICE_PROVIDER") {
      if (user.role !== "SERVICE_PROVIDER") return false;
      if (serviceFilter) {
        return user.service === serviceFilter;
      }
      return true;
    }
    return true;
  });

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h3 className="fw-bold mb-0" style={{ letterSpacing: 1.2 }}>
          <i className="bi bi-people-fill me-2" style={{ color: "#4B3BB6" }}></i>
          All Users
        </h3>
        <span className="badge bg-light text-dark fs-6 px-3 py-2 shadow-sm">
          Total: {users.length}
        </span>
      </div>
      <div className="row mb-3 g-2">
        <div className="col-md-4">
          <select
            className="form-select"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setServiceFilter("");
            }}
            style={{ borderRadius: 8, background: "#f8f9fa" }}
          >
            <option value="ALL">All Roles</option>
            <option value="USER">Customer</option>
            <option value="SERVICE_PROVIDER">Service Provider</option>
          </select>
        </div>
        {roleFilter === "SERVICE_PROVIDER" && (
          <div className="col-md-4">
            <select
              className="form-select"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              style={{ borderRadius: 8, background: "#f8f9fa" }}
            >
              <option value="">All Services</option>
              {allServices.map((service) => (
                <option key={service.id} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      {error && (
        <div className="alert alert-danger py-2 mb-3">{error}</div>
      )}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle shadow-sm" style={{ borderRadius: 12, overflow: "hidden" }}>
          <thead className="table-light">
            <tr>
              <th>
                <i className="bi bi-hash"></i> ID
              </th>
              <th>
                <i className="bi bi-person-circle"></i> Name
              </th>
              <th>
                <i className="bi bi-envelope"></i> Email
              </th>
              <th>
                <i className="bi bi-telephone"></i> Phone
              </th>
              <th>
                <i className="bi bi-geo-alt"></i> Address
              </th>
              <th>
                <i className="bi bi-person-badge"></i> Role
              </th>
              {roleFilter === "SERVICE_PROVIDER" && (
                <th>
                  <i className="bi bi-briefcase"></i> Service
                </th>
              )}
              <th>
                <i className="bi bi-trash"></i> Delete
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers && filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>
                    <span className="fw-semibold">{user.name}</span>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.address}</td>
                  <td>
                    <span
                      className={
                        user.role === "USER"
                          ? "badge bg-primary"
                          : "badge bg-warning text-dark"
                      }
                      style={{ fontSize: 13, letterSpacing: 1 }}
                    >
                      {user.role}
                    </span>
                  </td>
                  {roleFilter === "SERVICE_PROVIDER" && (
                    <td>{user.service || "-"}</td>
                  )}
                  <td>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(user.id)}
                      title="Delete User"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={roleFilter === "SERVICE_PROVIDER" ? 8 : 7} className="text-center">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;