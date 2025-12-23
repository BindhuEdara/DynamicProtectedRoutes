import { Navigate, Outlet } from "react-router-dom";
import React from 'react';

function ProtectedRoute() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    return <Navigate to= "/login" replace />
  }
  return <Outlet />
}
export default ProtectedRoute;
