import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  if (!isAuthenticated) {
    // Foydalanuvchi kirmagan bo'lsa Login sahifasiga yuboramiz
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;