import { NavLink } from "react-router-dom";

import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaCog,
  FaCalendarAlt
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white p-5">
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-8">HRMS</h1>

      {/* Navigation */}
      <nav>
        <ul className="space-y-4">

          <li>
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-800"
                }`
              }
            >
              <FaHome />
              <span>Dashboard</span>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/dashboard/employees"
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-800"
                }`
              }
            >
              <FaUsers />
              <span>Employees</span>
            </NavLink>
          </li>

         <li>
  <NavLink
    to="/dashboard/departments"
    className={({ isActive }) =>
      `flex items-center gap-3 p-2 rounded transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800"
      }`
    }
  >
    <FaBuilding />
    <span>Departments</span>
  </NavLink>
</li>

          <li>
  <NavLink
    to="/dashboard/attendance"
    className={({ isActive }) =>
      `flex items-center gap-3 p-2 rounded transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800"
      }`
    }
  >
    <FaCalendarCheck />
    <span>Attendance</span>
  </NavLink>
</li>
<li>
  <NavLink
    to="/dashboard/leave"
    className={({ isActive }) =>
      `flex items-center gap-3 p-2 rounded transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800"
      }`
    }
  >
    <FaCalendarAlt />
    <span>Leave Management</span>
  </NavLink>
</li>

         <li>
  <NavLink
    to="/dashboard/payroll"
    className={({ isActive }) =>
      `flex items-center gap-3 p-2 rounded transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800"
      }`
    }
  >
    <FaMoneyBillWave />
    <span>Payroll</span>
  </NavLink>
</li>

  
<li>
  <NavLink
    to="/dashboard/holidays"
    className={({ isActive }) =>
      `flex items-center gap-3 p-2 rounded transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800"
      }`
    }
  >
    <FaCalendarAlt />
    <span>Holidays</span>
  </NavLink>
</li>

        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;