import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useRole from "../../hooks/useRole";
import Loading from "../Loading/Loading";

const SuperAdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { isSuperAdmin, isAdmin, isRoleLoading } = useRole();
  const location = useLocation();

  if (loading || (user && isRoleLoading)) {
    return <Loading text="Checking permissions..." />;
  }

  if (!user) {
    return <Navigate state={{ from: location.pathname }} to="/login" replace />;
  }

  if (!isSuperAdmin) {
    return (
      <Navigate
        to={isAdmin ? "/dashboard/admin-home" : "/dashboard/user-home"}
        replace
      />
    );
  }

  return children;
};

export default SuperAdminRoute;
