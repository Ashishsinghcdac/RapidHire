import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isLoggedIn, getCurrentUserRole } from "./auth";

const ProtectedRoute = ({ allowedRoles }) => {
  const isAuthenticated = isLoggedIn();
  const userRole = getCurrentUserRole();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
export default ProtectedRoute;