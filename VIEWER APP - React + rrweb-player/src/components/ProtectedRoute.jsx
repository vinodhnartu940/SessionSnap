// import { Navigate } from "react-router";
// import { useAuth } from "../context/AuthContext";

// export default function ProtectedRoute({ children }) {
//   // const { user } = useAuth();

//   if (!user) {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// }

import React, { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { accessToken } = useContext(AuthContext);

  if (!accessToken) {
    // Redirect to login if no accessToken
    return <Navigate to="/auth" replace />;
  }

  // AccessToken exists — allow access
  return children;
};

export default ProtectedRoute;
