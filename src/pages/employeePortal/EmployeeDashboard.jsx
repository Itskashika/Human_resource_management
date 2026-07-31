import { Link } from "react-router-dom";
import {
  FaCalendarCheck,
  FaMoneyBillWave,
  FaClipboardList,
  FaUmbrellaBeach,
  FaUser,
  FaArrowRight,
} from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import attendanceService from "../../appwrite/attendanceService";
import leaveService from "../../appwrite/leaveService";
import payrollService from "../../appwrite/payrollService";
import EmployeeContext from "../../context/EmployeeContext";

import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function EmployeeDashboard() {
 
const { currentEmployee, loading } = useContext(EmployeeContext);
const [stats, setStats] = useState({
  presentDays: 0,
  leaveBalance:10,
  pendingRequests: 0,
  netSalary: 0,
  payrollMonth: "--",
});



const attendanceChartData = {
  labels: ["Present", "Absent"],
  datasets: [
    {
      label: "Days",
      data: [stats.presentDays, Math.max(30 - stats.presentDays, 0)],
      backgroundColor: ["#0f172a", "#94a3b8"],
      borderRadius: 8,
    },
  ],
};

const leaveChartData = {
  labels: ["Available", "Used"],
  datasets: [
    {
      data: [stats.leaveBalance, 12 - stats.leaveBalance],
      backgroundColor: ["#059669", "#374151"],
      borderWidth: 0,
    },
  ],
};

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
  },
  scales: {
    y: { beginAtZero: true },
  },
};



// Add this line
const [recentLeave, setRecentLeave] = useState(null);

if (loading) {
  return <div className="p-6 text-center text-gray-500">Loading dashboard...</div>;
}

if (!currentEmployee) {
  return (
    <div className="p-6 text-center text-red-500">
      Employee not found. Please contact HR.
    </div>
  );
}

const employee = currentEmployee;

  const quickActions = [
    {
      title: "Mark Attendance",
      description: "Check in or check out for today",
      icon: FaCalendarCheck,
      link: "/employee/attendance",
      color: "green",
    },
    {
      title: "Apply Leave",
      description: "Submit a new leave request",
      icon: FaUmbrellaBeach,
      link: "/employee/leaves",
      color: "blue",
    },
    {
      title: "View Payroll",
      description: "Check your salary details",
      icon: FaMoneyBillWave,
      link: "/employee/payroll",
      color: "purple",
    },
    {
      title: "Update Profile",
      description: "Manage personal information",
      icon: FaUser,
      link: "/employee/profile",
      color: "orange",
    },
  ];

  useEffect(() => {
  loadDashboardStats();
}, [employee.employeeId]);

const loadDashboardStats = async () => {
  try {
    // Attendance
    const attendanceData = await attendanceService.getAllAttendance();
    const myAttendance = attendanceData.filter(
      (record) => record.employeeId === employee.employeeId
    );

    // Count present days
    const presentDays = myAttendance.filter((record) => record.checkIn).length;

    // Leave requests
    const leaveData = await leaveService.getAllLeaveRequests();
    const myLeaves = leaveData.filter(
      (leave) => leave.employeeId === employee.employeeId
    );

    // Get latest leave request
    const sortedLeaves = [...myLeaves].sort(
      (a, b) => new Date(b.$createdAt) - new Date(a.$createdAt)
    );

    const latestLeave = sortedLeaves[0] || null;
    setRecentLeave(latestLeave);
const pendingRequests = myLeaves.filter(
  (leave) => leave.status === "Pending"
).length;

   // Approved leaves
const approvedLeaves = myLeaves.filter(
  (leave) => leave.status === "Approved"
);

// Calculate total approved leave days
const usedLeaveDays = approvedLeaves.reduce((total, leave) => {
  const from = new Date(leave.fromDate);
  const to = new Date(leave.toDate);

  // Difference in days (inclusive)
  const diffTime = to - from;
  const days = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

  return total + days;
}, 0);

// Annual leave entitlement
const annualLeaveEntitlement = 12;

// Remaining balance
const leaveBalance = Math.max(
  annualLeaveEntitlement - usedLeaveDays,
  0
);

    // Payroll
    const payrollData = await payrollService.getAllPayroll();
    const myPayroll = payrollData.filter(
      (record) => record.employeeId === employee.employeeId
    );

    const latestPayroll = myPayroll[0];

    setStats({
      presentDays,
      leaveBalance,
      pendingRequests,
      netSalary: latestPayroll?.netSalary || 0,
      payrollMonth: latestPayroll?.month || "--",
    });
  } catch (error) {
    console.error("Failed to load dashboard stats:", error);
  }
};

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
    <div className="bg-white border border-gray-200 rounded-2xl p-6">
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-4">
      <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xl font-bold">
        {employee.firstName?.[0]}
      </div>

      <div>
        <p className="text-sm text-gray-500">Employee Dashboard</p>
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome back, {employee.firstName} {employee.lastName}
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          {employee.designation} • {employee.department}
        </p>
      </div>
    </div>

  
    <div className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 min-w-[220px]">
      <p className="text-sm text-gray-500">Today</p>
      <p className="text-lg font-semibold text-gray-900 mt-1">
        {new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
      <p className="text-sm text-gray-500 mt-1">
        {new Date().toLocaleDateString("en-IN", { weekday: "long" })}
      </p>
    </div>
  </div>
</div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
              <FaCalendarCheck className="text-xl" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
              This month
            </span>
          </div>
          <p className="text-gray-500 text-sm mt-4">Present Days</p>
          <h2 className="text-3xl font-bold text-gray-800 mt-1">{stats.presentDays}</h2>
          <p className="text-sm text-gray-500 mt-2">2 days absent this month</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <FaUmbrellaBeach className="text-xl" />
            </div>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              Available
            </span>
          </div>
          <p className="text-gray-500 text-sm mt-4">Leave Balance</p>
          <h2 className="text-3xl font-bold text-gray-800 mt-1">{stats.leaveBalance} Days</h2>
          <p className="text-sm text-gray-500 mt-2">Annual leave remaining</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <FaClipboardList className="text-xl" />
            </div>
            <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
              Pending
            </span>
          </div>
          <p className="text-gray-500 text-sm mt-4">Pending Requests</p>
          <h2 className="text-3xl font-bold text-gray-800 mt-1">{stats.pendingRequests}</h2>
          <p className="text-sm text-gray-500 mt-2">Awaiting manager approval</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <FaMoneyBillWave className="text-xl" />
            </div>
            <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
              Latest
            </span>
          </div>
          <p className="text-gray-500 text-sm mt-4">Net Salary</p>
          <h2 className="text-3xl font-bold text-gray-800 mt-1">₹{stats.netSalary.toLocaleString()}</h2>
          <p className="text-sm text-gray-500 mt-2">{stats.payrollMonth} payroll credited</p>
        </div>
      </div>

      {/* Charts Section */}
<div className="flex items-center gap-3 py-2">
  <div className="h-px bg-gray-200 flex-1" />
  <span className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase">
    Insights
  </span>
  <div className="h-px bg-gray-200 flex-1" />
</div>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  {/* Attendance Chart */}
  <div className="bg-white border border-gray-200 rounded-xl p-5">
    <h2 className="text-xl font-semibold text-gray-800 mb-4">
      Attendance Overview
    </h2>

    <Bar data={attendanceChartData} options={chartOptions} />
  </div>

  {/* Leave Balance Chart */}
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
    <h2 className="text-xl font-semibold text-gray-800 mb-4">
      Leave Balance
    </h2>

    <div className="max-w-xs mx-auto">
      <Doughnut data={leaveChartData} />
    </div>

    <div className="text-center mt-4">
      <p className="text-sm text-gray-5">Remaining Leave</p>
      <p className="text-3xl font-bold text-blue-600">
        {stats.leaveBalance} / 12 days
      </p>
    </div>
  </div>
</div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Quick Actions</h2>
            <p className="text-gray-500 text-sm mt-1">
              Frequently used employee services
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                to={action.link}
                className="group border border-gray-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      action.color === "green"
                        ? "bg-green-100 text-green-600"
                        : action.color === "blue"
                        ? "bg-blue-100 text-blue-600"
                        : action.color === "purple"
                        ? "bg-purple-100 text-purple-600"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    <Icon className="text-xl" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition">
                        {action.title}
                      </h3>
                      <FaArrowRight className="text-gray-400 group-hover:text-blue-600 transition" />
                    </div>

                    <p className="text-sm text-gray-500 mt-2">{action.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Holiday */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
              <FaUmbrellaBeach />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Upcoming Holiday</h2>
              <p className="text-sm text-gray-500">Next company holiday</p>
            </div>
          </div>

          <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-800">Independence Day</p>
                <p className="text-sm text-gray-600 mt-1">Friday, 15 August 2026</p>
              </div>

              <div className="text-right">
                <p className="text-2xl font-bold text-orange-600">15</p>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Aug</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Leave Request */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
              <FaClipboardList />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Recent Leave Request</h2>
              <p className="text-sm text-gray-500">Latest submitted request</p>
            </div>
          </div>

          {recentLeave ? (
  <div className="rounded-xl border border-gray-200 p-4">
    <div className="flex items-start justify-between">
      <div>
        <p className="font-semibold text-gray-800">
          {recentLeave.leaveType}
        </p>

        <p className="text-sm text-gray-600 mt-1">
          {new Date(recentLeave.fromDate).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
          {" "}- {" "}
          {new Date(recentLeave.toDate).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          {recentLeave.reason}
        </p>
      </div>

      <span
        className={`px-3 py-1 rounded-full text-sm font-medium ${
          recentLeave.status === "Approved"
            ? "bg-green-100 text-green-700"
            : recentLeave.status === "Rejected"
            ? "bg-red-100 text-red-700"
            : "bg-orange-100 text-orange-700"
        }`}
      >
        {recentLeave.status}
      </span>
    </div>
  </div>
) : (
  <div className="rounded-xl border border-gray-200 p-6 text-center text-gray-500">
    No leave requests submitted yet.
  </div>
)}
         
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;