import React, { useContext, useEffect, useState } from "react";
import { Outlet } from "react-router";
import { DashboardSidebar } from "../../components/DashboardSidebar";
import { DashboardTopBar } from "../../components/DashboardTopbar";
import { AuthContext } from "../../../../context/AuthContext";
import { attachTokenHandlers } from "../../../../api/axiosInstance";
import { getUserinfo } from "../../../../api/userApi";

const Dashboard = () => {
  const { accessToken, setAccessToken } = useContext(AuthContext);
  const [user, setuser] = useState({});
  useEffect(() => {
    attachTokenHandlers(
      () => accessToken,
      (token) => setAccessToken(token)
    );

    getUserInfo();
  }, [accessToken, setAccessToken]);

  const getUserInfo = async () => {
    const res = await getUserinfo();
    if (res.data.success) {
      setuser(res.data.data);
    }
  };
  return (
    <div>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-gray-50 via-white to-gray-50/50">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardTopBar user={user} />

          <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
