import { useEffect, useState } from "react";
import leaveService from "../../appwrite/leaveService";
import { useContext} from "react";
import EmployeeContext from "../../context/EmployeeContext";

function MyLeaves() {
   
const { currentEmployee, loading } = useContext(EmployeeContext);
  const [formData, setFormData] = useState({
    leaveType: "Casual Leave",
    fromDate: "",
    toDate: "",
    reason: "",
  });

 const [leaveHistory, setLeaveHistory] = useState([]);
const [loadingHistory, setLoadingHistory] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await leaveService.createLeaveRequest({
      employeeId: currentEmployee.employeeId,
employeeName: `${currentEmployee.firstName || ""} ${currentEmployee.lastName || ""}`.trim(),
      leaveType: formData.leaveType,
      fromDate: formData.fromDate,
      toDate: formData.toDate,
      reason: formData.reason,
      status: "Pending",
    });

    // Reload leave history
    await loadLeaveHistory();

    // Reset form
    setFormData({
      leaveType: "Casual Leave",
      fromDate: "",
      toDate: "",
      reason: "",
    });

    alert("Leave request submitted successfully!");
  } catch (error) {
    console.error(error);
    alert("Failed to submit leave request");
  }
};

  useEffect(() => {
  if (currentEmployee) {
    loadLeaveHistory();
  }
}, [currentEmployee]);

const loadLeaveHistory = async () => {
  try {
    setLoadingHistory(true);

    const data = await leaveService.getAllLeaveRequests();

    // Show only this employee's leaves
    const myLeaves = data.filter(
  (leave) => leave.employeeId === currentEmployee.employeeId
);

    setLeaveHistory(myLeaves);
  } catch (error) {
    console.error(error);
  } finally {
    setLoadingHistory(false);
  }
};
if (loading) {
  return (
    <div className="p-6 text-center text-gray-500">
      Loading leave data...
    </div>
  );
}

if (!currentEmployee) {
  return (
    <div className="p-6 text-center text-red-500">
      Employee not found. Please contact HR.
    </div>
  );
}

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">My Leaves</h1>
        <p className="text-gray-500 mt-1">
          Apply for leave and track your requests
        </p>
      </div>

      {/* Apply Leave Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Apply Leave</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Leave Type
              </label>
              <select
                name="leaveType"
                value={formData.leaveType}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option>Casual Leave</option>
                <option>Sick Leave</option>
                <option>Annual Leave</option>
                <option>Work From Home</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Date
                </label>
                <input
                  type="date"
                  name="fromDate"
                  value={formData.fromDate}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  To Date
                </label>
                <input
                  type="date"
                  name="toDate"
                  value={formData.toDate}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              rows="4"
              placeholder="Enter reason for leave..."
              required
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold transition"
          >
            Submit Leave Request
          </button>
        </form>
      </div>

      {/* Leave History */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">My Leave Requests</h2>
          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {leaveHistory.length} requests
          </span>
        </div>
        {loadingHistory && (
  <div className="text-center py-6 text-gray-500">
    Loading leave history...
  </div>
)}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200 text-left">
                <th className="py-3 px-4 font-semibold text-gray-700">Leave Type</th>
                <th className="py-3 px-4 font-semibold text-gray-700">From</th>
                <th className="py-3 px-4 font-semibold text-gray-700">To</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>

            <tbody>
              {leaveHistory.map((leave) => (
                <tr key={leave.$id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium text-gray-800">{leave.leaveType}</td>
                  <td className="py-4 px-4 text-gray-700">{leave.fromDate}</td>
                  <td className="py-4 px-4 text-gray-700">{leave.toDate}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        leave.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : leave.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {leave.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MyLeaves;