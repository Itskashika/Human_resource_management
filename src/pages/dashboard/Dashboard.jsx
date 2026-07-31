import { useEffect, useState } from "react";
import employeeService from "../../appwrite/employeeService";
import departmentService from "../../appwrite/departmentService";
import leaveService from "../../appwrite/leaveService";

import attendanceService from "../../appwrite/attendanceService";
import { Link, useLocation } from "react-router-dom";

function Dashboard() {
  // Stats state
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    activeEmployees: 0,
    inactiveEmployees: 0,
    pendingLeaves: 0,
  });
    const location = useLocation();

  // Store raw data for Recent Activity
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [attendance, setAttendance] = useState([]);

 useEffect(() => {
    loadDashboardData();
  }, [location.pathname]);

  const loadDashboardData = async () => {
    try {
      const employeeData = await employeeService.getAllEmployees();
      const departmentData = await departmentService.getAllDepartments();
      const leaveData = await leaveService.getAllLeaveRequests();
      const attendanceData = await attendanceService.getAllAttendance();

      // Save raw data
      setEmployees(employeeData);
      setDepartments(departmentData);
      setLeaves(leaveData);
      setAttendance(attendanceData);

      // Calculate stats
      const active = employeeData.filter(
        (emp) => emp.status === "Active"
      ).length;

      const inactive = employeeData.filter(
        (emp) => emp.status === "Inactive"
      ).length;

      const pendingLeaves = leaveData.filter(
        (leave) => leave.status === "Pending"
      ).length;

      const today = new Date().toISOString().split("T")[0];

const absentToday = attendanceData.filter(
  (record) => record.date === today && record.status === "Absent"
).length;

      setStats({
        totalEmployees: employeeData.length,
        totalDepartments: departmentData.length,
        activeEmployees: active,
        inactiveEmployees: inactive,
        pendingLeaves: pendingLeaves,
        absentToday: absentToday,
      });
    } catch (error) {
      console.error(error);
    }
  };

  // Dashboard cards
  const cards = [
    {
      title: "Total Employees",
      value: stats.totalEmployees,
      color: "bg-blue-500",
      icon: "👨‍💼",
    },
    {
      title: "Departments",
      value: stats.totalDepartments,
      color: "bg-purple-500",
      icon: "🏢",
    },
    {
      title: "Active Employees",
      value: stats.activeEmployees,
      color: "bg-green-500",
      icon: "✅",
    },
    {
      title: "Inactive Employees",
      value: stats.inactiveEmployees,
      color: "bg-red-500",
      icon: "⛔",
    },
    {
      title: "Pending Leaves",
      value: stats.pendingLeaves,
      color: "bg-orange-500",
      icon: "📝",
    },
  ];

  // Recent Activity
  const recentActivities = [
  // Latest employees
  ...[...employees].reverse().slice(0, 3).map((emp) => ({
    type: "employee",
    message: `New employee added: ${emp.firstName} ${emp.lastName}` ,
    time: "Recently",
  })),

  // Latest departments
  ...[...departments].reverse().slice(0, 2).map((dept) => ({
    type: "department",
    message: `Department created: ${dept.name}` ,
    time: "Today",
  })),

  // Latest approved leaves
  ...[...leaves]
    .reverse()
    .filter((leave) => leave.status === "Approved")
    .slice(0, 2)
    .map((leave) => ({
      type: "leave",
      message: `Leave approved for ${leave.employeeName}` ,
      time: "Today",
    })),
].slice(0, 6);
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{card.title}</p>
                <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
              </div>

              {/* Icon */}
              <div
                className={`${card.color} w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl`}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="mt-10 bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Recent Activity</h2>
            <p className="text-gray-500 text-sm">
              Latest actions across employees, departments, and leave management
            </p>
          </div>
        </div>

        {recentActivities.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No recent activity available
          </div>
        ) : (
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition"
              >
                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                    activity.type === "employee"
                      ? "bg-green-500"
                      : activity.type === "department"
                      ? "bg-purple-500"
                      : "bg-blue-500"
                  }`}
                >
                  {activity.type === "employee"
                    ? "👤"
                    : activity.type === "department"
                    ? "🏢"
                    : "📝"}
                </div>

                {/* Message */}
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{activity.message}</p>
                  <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Pending Approvals */}
<div className="mt-10 bg-white rounded-xl shadow-md p-6">

  <div className="flex items-center justify-between mb-6">
    <div>
      <h2 className="text-2xl font-bold">Pending Approvals</h2>
      <p className="text-gray-500 text-sm">
        Items that require HR attention
      </p>
    </div>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    {/* Pending Leaves */}
    <div className="border rounded-lg p-5 hover:shadow-md transition">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg">Pending Leaves</h3>
        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
          {stats.pendingLeaves}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4">
        Leave requests waiting for approval.
      </p>

     <Link
  to="/dashboard/leave?status=Pending"
  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
>
  Review Pending Requests →
</Link>
    </div>

    {/* Inactive Employees */}
    <div className="border rounded-lg p-5 hover:shadow-md transition">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg">Inactive Employees</h3>
        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
          {stats.inactiveEmployees}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4">
        Employee accounts marked as inactive.
      </p>

      <Link
  to="/dashboard/employees?status=Inactive"
  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
>
  View Inactive Employees →
</Link>
    </div>

    {/* Attendance Review */}
    <div className="border rounded-lg p-5 hover:shadow-md transition">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg">Attendance Review</h3>
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
          Today
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4">
        Review today’s attendance records and absentees.
      </p>

      <Link
        to="/dashboard/attendance"
        className="text-blue-600 hover:text-blue-700 font-medium text-sm"
      >
        Open Attendance →
      </Link>
    </div>

  </div>
</div>
    </div>
    
  );
}

export default Dashboard;