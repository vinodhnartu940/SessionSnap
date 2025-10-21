import React from "react";
import { Navigate, Route, Routes } from "react-router";
import Dashboard from "./pages/dashboard/Dashboard";
import Sessions from "./pages/Sessions";
import Dashboardoverview from "./pages/dashboard/Dashboardoverview";

const UserRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="" element={<Navigate to="dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route
            path=""
            element={<Dashboardoverview></Dashboardoverview>}
          ></Route>
          <Route path="sessions" element={<Sessions />}></Route>
        </Route>
      </Routes>
    </div>
  );
};

export default UserRoutes;
