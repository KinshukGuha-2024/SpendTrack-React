import { Routes, Route, Navigate  } from "react-router-dom";
import HomePage from "../components/pages/home";
import NotFoundPage from "../components/layouts/NotFoundPage";
import Login from "../components/pages/auth/login";
import Register from "../components/pages/auth/register";
import ContactUs from "../components/pages/contactus/contactus";
const AppRoutes = () => {
  return (
    <Routes>
    <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/contact" element={<ContactUs />} />

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />

      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />
    </Routes>
  );
};

export default AppRoutes;
