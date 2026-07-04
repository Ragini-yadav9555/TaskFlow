import React, { useMemo } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export const ProtectedRoute = ({ children }) => {
  try {
    const { isAuthenticated } = useSelector((state) => state.auth);

    // Use useMemo to prevent unnecessary re-renders
    const shouldNavigate = useMemo(() => !isAuthenticated, [isAuthenticated]);

    if (shouldNavigate) {
      console.log("User not authenticated, redirecting to login");
      return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
  } catch (error) {
    console.error("Error in ProtectedRoute:", error);
    // Fallback to login on error
    return <Navigate to="/login" replace />;
  }
};
