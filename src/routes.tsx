import React from "react";
import { Route, Routes } from "react-router-dom";
import App from "./App";
import AccountDelete from "./pages/AccountDelete";
import DeletePolicy from "./pages/DeletePolicy";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<App />} />
    <Route path="/delete" element={<DeletePolicy />} />
  </Routes>
);

export default AppRoutes;
