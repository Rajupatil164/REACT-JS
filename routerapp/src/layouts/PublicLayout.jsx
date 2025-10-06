// src/layouts/PublicLayout.jsx
import Navbar from "../components/Navbar";
import Breadcrumbs from "../components/Breadcrumbs";
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div>
      <Navbar />
      <Breadcrumbs />
      <Outlet />
    </div>
  );
}
