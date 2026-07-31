import { useEffect, useState } from "react";
import leaveService from "../../appwrite/leaveService";
import { useSearchParams } from "react-router-dom";

function LeaveManagement() {
    const [searchParams] = useSearchParams();

const initialStatus = searchParams.get("status") || "All";
  const [leaveRequests, setLeaveRequests] = useState([]);
const [statusFilter, setStatusFilter] = useState(initialStatus);

  useEffect(() => {
    loadLeaveRequests();
  }, []);

  const loadLeaveRequests = async () => {
    try {
      const data = await leaveService.getAllLeaveRequests();
      setLeaveRequests(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatusUpdate = async (rowId, status) => {
    try {
      await leaveService.updateLeaveStatus(rowId, status);
      alert(`Leave request ${status.toLowerCase()} successfully!`);
      loadLeaveRequests();
    } catch (error) {
      console.error(error);
      alert("Failed to update leave request.");
    }
  };

  const filteredRequests =
    statusFilter === "All"
      ? leaveRequests
      : leaveRequests.filter((req) => req.status === statusFilter);

  const pendingCount = leaveRequests.filter((r) => r.status === "Pending").length;
  const approvedCount = leaveRequests.filter((r) => r.status === "Approved").length;
  const rejectedCount = leaveRequests.filter((r) => r.status === "Rejected").length;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Leave Management</h1>
          <p className="text-gray-500 mt-1">
            Review and manage employee leave requests
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Pending Requests</p>
          <h2 className="text-4xl font-bold text-orange-600 mt-2">{pendingCount}</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Approved Requests</p>
          <h2 className="text-4xl font-bold text-green-600 mt-2">{approvedCount}</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Rejected Requests</p>
          <h2 className="text-4xl font-bold text-red-600 mt-2">{rejectedCount}</h2>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
        <label className="font-medium">Filter by Status:</label>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded-lg"
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-6 py-4">Employee</th>
              <th className="text-left px-6 py-4">Leave Type</th>
              <th className="text-left px-6 py-4">From</th>
              <th className="text-left px-6 py-4">To</th>
              <th className="text-left px-6 py-4">Status</th>
              <th className="text-left px-6 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-10 text-gray-500">
                  No leave requests found
                </td>
              </tr>
            ) : (
              filteredRequests.map((request) => (
                <tr key={request.$id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold">{request.employeeName}</p>
                      <p className="text-sm text-gray-500">{request.employeeId}</p>
                    </div>
                  </td>

                  <td className="px-6 py-4">{request.leaveType}</td>
                  <td className="px-6 py-4">{request.fromDate}</td>
                  <td className="px-6 py-4">{request.toDate}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        request.status === "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : request.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    {request.status === "Pending" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleStatusUpdate(request.$id, "Approved")}
                          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => handleStatusUpdate(request.$id, "Rejected")}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">No actions available</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeaveManagement;