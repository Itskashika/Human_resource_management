import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaCalendarCheck,
  FaClipboardList,
  FaMoneyBillWave,
  FaUmbrellaBeach,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import { useContext } from "react";
import EmployeeContext from "../../context/EmployeeContext";
import authService from "../../appwrite/authService";

function EmployeeLayout() {
  const { currentEmployee, loading } = useContext(EmployeeContext);
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition font-medium ${
      isActive
        ? "bg-blue-600 text-white shadow"
        : "text-gray-300 hover:bg-slate-800 hover:text-white"
    }`;

  // Logout employee
  const handleLogout = async () => {
    try {
      await authService.logout();

      // Go to login page after logout
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-500 mt-4">
            Loading employee portal...
          </p>
        </div>
      </div>
    );
  }

  // Employee not found
  if (!currentEmployee) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-md text-center max-w-md">
          <h2 className="text-2xl font-bold text-red-600 mb-2">
            Employee Not Found
          </h2>

          <p className="text-gray-600">
            Your employee profile could not be found. Please contact the HR
            administrator.
          </p>
        </div>
      </div>
    );
  }

  const firstName =
    currentEmployee.name?.split(" ")[0] || "Employee";

  return (
    <div className="min-h-screen bg-gray-100 flex">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-5">
        
        {/* Logo / Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold">
            Employee Portal
          </h1>

          <p className="text-sm text-gray-400 mt-1">
            Self-service dashboard
          </p>
        </div>

        {/* Employee mini card */}
        <div className="bg-slate-800 rounded-2xl p-4 mb-6 border border-slate-700">
          <div className="flex items-center gap-3">
            
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-lg font-bold">
              {firstName.charAt(0)}
            </div>

            <div>
              <p className="font-semibold text-white">
                {currentEmployee.name}
              </p>

              <p className="text-xs text-gray-400">
                {currentEmployee.employeeId}
              </p>
            </div>

          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          
          <NavLink
            to="/employee"
            end
            className={linkClass}
          >
            <FaHome />
            Dashboard
          </NavLink>

          <NavLink
            to="/employee/attendance"
            className={linkClass}
          >
            <FaCalendarCheck />
            Mark Attendance
          </NavLink>

          <NavLink
            to="/employee/leaves"
            className={linkClass}
          >
            <FaClipboardList />
            My Leaves
          </NavLink>

          <NavLink
            to="/employee/payroll"
            className={linkClass}
          >
            <FaMoneyBillWave />
            My Payroll
          </NavLink>

          <NavLink
            to="/employee/holidays"
            className={linkClass}
          >
            <FaUmbrellaBeach />
            Holidays
          </NavLink>

          <NavLink
            to="/employee/profile"
            className={linkClass}
          >
            <FaUser />
            My Profile
          </NavLink>

        </nav>

        {/* Logout */}
        <div className="mt-8 pt-6 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-red-600 hover:text-white transition font-medium"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>

      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Employee Self-Service Portal
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Welcome back,{" "}
              <span className="font-medium text-gray-700">
                {currentEmployee.name}
              </span>
            </p>
          </div>

          <div className="text-right">
            <p className="font-semibold text-gray-800">
              {currentEmployee.employeeId}
            </p>

            <p className="text-sm text-gray-500">
              {currentEmployee.designation}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              {currentEmployee.department}
            </p>
          </div>

        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          
          <Outlet />

          {/* Footer */}
          <footer className="text-center text-sm text-gray-500 py-6 border-t mt-8">
            © 2026 HRMS • Employee Self-Service Portal
          </footer>

        </main>

      </div>
    </div>
  );
}

export default EmployeeLayout;