import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";


function DashboardLayout() {
  return (
    <>
      {/* Top Navigation */}
      <Navbar />

      {/* Sidebar + Main Content */}
      <div className="flex">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Right Page Content */}
        <main className="flex-1 p-6 bg-gray-100 min-h-screen">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default DashboardLayout;