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


  if (loading) return <p>Loading users...</p>;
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
      <h3 className="mb-4 fw-bold text-center">All Users</h3>
      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setServiceFilter("");
            }}
          >
            <option value="ALL">All Roles</option>
            <option value="USER">Customer</option>
            <option value="SERVICE_PROVIDER">Service Provider</option>
          </select>
        </div>
        {roleFilter === "SERVICE_PROVIDER" && (
          <div className="col-md-4 mb-2">
            <select
              className="form-select"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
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
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Role</th>
              {roleFilter === "SERVICE_PROVIDER" && <th>Service</th>}
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers && filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.address}</td>
                  <td>{user.role}</td>
                  {roleFilter === "SERVICE_PROVIDER" && (
                    <td>{user.service || "-"}</td>
                  )}
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(user.id)}
                    >
                      Delete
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