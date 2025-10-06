// src/layouts/DashboardLayout.jsx
import Navbar from "../components/Navbar";
import Breadcrumbs from "../components/Breadcrumbs";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div>
      <Navbar />
      <h2>Dashboard Area</h2>
      <Breadcrumbs />
      <Outlet />
    </div>
  );
}
