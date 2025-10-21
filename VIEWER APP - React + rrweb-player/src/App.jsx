import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import SessionPlayer from "./components/SessionPlayer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import "./App.css";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "../src/context/AuthContext";
import ManageWebsites from "./pages/ManageWebsites";
import Navbar from "./components/Navbar";
import EnhancedSessionList from "./components/SessionList";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import PageNotFound from "./pages/PageNotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ForgotPassword from "./pages/ForgotPassword";

//lazy loading concept

const UserRoutes = lazy(() => import("./features/user/UserRoutes"));

function App() {
  return (
    <>
      <div className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/session/:id" element={<SessionPlayer />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />}></Route>
          <Route
            path="/user/*"
            element={
              <ProtectedRoute>
                <Suspense fallback={<div>Loading...</div>}>
                  <UserRoutes />
                </Suspense>
              </ProtectedRoute>
            }
          >
            <Route path="sessions" element={<EnhancedSessionList />} />
            <Route path="site/lists" element={<ManageWebsites />} />
          </Route>

          {/* <Route
            path="/site/lists"
            element={
              <ProtectedRoute>
                <SitesOrganizations />
              </ProtectedRoute>
            }
          /> */}

          <Route path="/*" element={<PageNotFound />}></Route>
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </>
  );
}

export default App;
