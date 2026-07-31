import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaBell,
  FaSearch,
  FaUserCircle,
  FaChevronDown,
  FaSignOutAlt,
} from "react-icons/fa";
import leaveService from "../../appwrite/leaveService";
import authService from "../../appwrite/authService";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [unreadCount, setUnreadCount] = useState(0);

  // Dynamic page title
  const pageTitle = useMemo(() => {
    const path = location.pathname;

    if (path.includes("/employees")) return "Employees";
    if (path.includes("/departments")) return "Departments";
    if (path.includes("/attendance")) return "Attendance";
    if (path.includes("/leave")) return "Leave Management";
    if (path.includes("/payroll")) return "Payroll";
    if (path.includes("/holidays")) return "Holidays";
    return "Dashboard";
  }, [location.pathname]);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Load pending leaves
  useEffect(() => {
    loadPendingLeaves();
  }, []);

const loadPendingLeaves = async () => {
  try {
    const leaves = await leaveService.getAllLeaveRequests();

    const pending = leaves
      .filter((leave) => leave.status === "Pending")
      .slice(0, 5);

    setPendingLeaves(pending);
    setUnreadCount(pending.length); // set unread count
  } catch (error) {
    console.error(error);
  }
};

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Failed to logout");
    }
  };
  const handleBellClick = () => {
  setShowNotifications((prev) => !prev);

  // Clear unread count when opening dropdown
  if (!showNotifications) {
    setUnreadCount(0);
  }
};

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Left Section */}
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{pageTitle}</h1>
              <p className="text-sm text-gray-500">
                {currentTime.toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
                &nbsp;•&nbsp;
                {currentTime.toLocaleTimeString("en-IN")}
              </p>
            </div>

            
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-5">
            {/* Notifications */}
            <div className="relative">
              <button
               onClick={handleBellClick}
                className="relative p-2 rounded-xl hover:bg-gray-100 transition"
              >
                <FaBell className="text-xl text-gray-700" />

               {unreadCount > 0 && (
  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
    {unreadCount}
  </span>
)}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                  <div className="p-4 border-b bg-gray-50">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-800">
                        Pending Leave Requests
                      </h3>

                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                        {pendingLeaves.length} pending
                      </span>
                    </div>
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {pendingLeaves.length === 0 ? (
                      <div className="p-6 text-center text-gray-500">
                        No pending leave requests
                      </div>
                    ) : (
                      pendingLeaves.map((leave) => (
                        <div
                          key={leave.$id}
                          className="p-4 border-b hover:bg-gray-50 transition"
                        >
                          <p className="font-medium text-gray-800">{leave.employeeName}</p>
                          <p className="text-sm text-gray-500">{leave.leaveType}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {leave.fromDate} - {leave.toDate}
                          </p>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="p-3 bg-gray-50 border-t">
                    <Link
                      to="/dashboard/leave?status=Pending"
                      className="block text-center text-blue-600 hover:text-blue-700 font-medium text-sm"
                      onClick={() => setShowNotifications(false)}
                    >
                      View all pending requests
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition"
              >
                <FaUserCircle className="text-3xl text-gray-700" />

                <div className="text-left hidden md:block">
                  <p className="font-medium text-gray-800">HR Admin</p>
                  <p className="text-sm text-gray-500">Administrator</p>
                </div>

                <FaChevronDown className="text-gray-400 text-sm" />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                  <div className="p-4 border-b">
                    <p className="font-semibold text-gray-800">HR Admin</p>
                    <p className="text-sm text-gray-500">hradmin@company.com</p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition"
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;