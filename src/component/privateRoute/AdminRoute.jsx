import React from "react";
import useRole from "../../hooks/useRole";
import useAuth from "../../hooks/useAuth";
import { Navigate, useLocation } from "react-router-dom";
import Loading from "../Loading/Loading";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { isAdmin, isSuperAdmin, isRoleLoading } = useRole();
  const location = useLocation();

  if (loading || (user && isRoleLoading)) {
    return <Loading text="Checking authentication..." />;
  }

  if (!user) {
    return <Navigate state={{ from: location.pathname }} to="/login" replace />;
  }

  if (isSuperAdmin) {
    return <Navigate to="/dashboard/super-admin" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/dashboard/user-home" replace />;
  }

  return children;
};

export default AdminRoute;
