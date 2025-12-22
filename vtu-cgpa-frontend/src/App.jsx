import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SGPA from "./pages/SGPA";
import CGPA from "./pages/CGPA";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SgpaHistory from "./pages/SgpaHistory";
import CgpaHistory from "./pages/CgpaHistory";
import Profile from "./pages/Profile";
import PrivateRoute from "./routes/PrivateRoutes";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRoute from "./routes/AdminRoute";
import Schemes from "./pages/admin/Schemes";
import OptionalGroups from "./pages/admin/OptionalGroups";
import Subjects from "./pages/admin/Subjects";
import Branches from "./pages/admin/Branches";
import SubjectsByScheme from "./pages/admin/SubjectsByScheme";
import { Toaster } from "react-hot-toast";
import Cursor from "./components/Cursor";
import Loader from "./components/Loader";
import { useEffect, useState } from "react";

function AppContent() {
  const location = useLocation(); // ✅ NOW SAFE
  const [loading, setLoading] = useState(true);

  // Initial load
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Route change loader
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {/* <Cursor /> */}
      {/* <Loader loading={loading} /> */}
      <Navbar />
      <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sgpa" element={<SGPA />} />
        <Route path="/cgpa" element={<CGPA />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        <Route
          path="/history/sgpa"
          element={
            <PrivateRoute>
              <SgpaHistory />
            </PrivateRoute>
          }
        />

        <Route
          path="/history/cgpa"
          element={
            <PrivateRoute>
              <CgpaHistory />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route path="/admin/schemes" element={<AdminRoute><Schemes /></AdminRoute>} />
        <Route path="/admin/optional-groups" element={<AdminRoute><OptionalGroups /></AdminRoute>} />
        <Route path="/admin/subjects" element={<AdminRoute><Subjects /></AdminRoute>} />
        <Route path="/admin/branches" element={<AdminRoute><Branches /></AdminRoute>} />
        <Route path="/admin/subjects/:schemeId" element={<AdminRoute><SubjectsByScheme /></AdminRoute>} />
      </Routes>
    </>
  );
}

export default function App() {
  return <AppContent />;
}
