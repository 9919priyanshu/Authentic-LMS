import React from "react";
import { Route, Routes } from "react-router-dom";
import LoginPage from "../pages/Login";
import Registeration from "../pages/Registeration";
import MyDashboard from "../pages/MyDashboard";

export default function AppRoute() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Registeration />} />
      <Route path="/dashboard" element={<MyDashboard />} />
    </Routes>
  );
}
