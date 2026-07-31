import { useEffect, useState } from "react";
import attendanceService from "../../appwrite/attendanceService";

function AttendancePage() {
  const [attendance, setAttendance] = useState([]);

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // Load attendance records from Appwrite
  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    try {
      const data = await attendanceService.getAllAttendance();
      setAttendance(data);
    } catch (error) {
      console.error(error);
    }
  };

  // Filter records by selected date
  const filteredAttendance = attendance.filter(
    (record) => record.date === selectedDate
  );

  // Summary counts
  const presentCount = filteredAttendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentCount = filteredAttendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const leaveCount = filteredAttendance.filter(
    (record) => record.status === "Leave"
  ).length;

  return (
    <div className="p-6">

      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Attendance Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Monitor employee attendance records and daily summary
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500 text-sm">Present</p>
          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {presentCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500 text-sm">Absent</p>
          <h2 className="text-4xl font-bold text-red-600 mt-2">
            {absentCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500 text-sm">On Leave</p>
          <h2 className="text-4xl font-bold text-yellow-600 mt-2">
            {leaveCount}
          </h2>
        </div>

      </div>

      {/* Date Filter */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row md:items-center gap-4">

        <div>
          <p className="font-medium">Filter by Date</p>
          <p className="text-sm text-gray-500">
            Select a date to view attendance records
          </p>
        </div>

        <div className="flex-1"></div>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Attendance Records</h2>
          <p className="text-gray-500 text-sm mt-1">
            Showing records for <span className="font-medium">{selectedDate}</span>
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">

            <thead className="bg-gray-100">
              <tr>
                  <th className="text-left px-6 py-4 font-semibold">Employee ID</th>
    <th className="text-left px-6 py-4 font-semibold">Employee Name</th>
    <th className="text-left px-6 py-4 font-semibold">Date</th>
    <th className="text-left px-6 py-4 font-semibold">Check In</th>
    <th className="text-left px-6 py-4 font-semibold">Check Out</th>
    <th className="text-left px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendance.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-12 text-gray-500">
                    <div>
                      <h3 className="text-lg font-semibold">No attendance records found</h3>
                      <p className="mt-1">
                        No records are available for {selectedDate}.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredAttendance.map((record) => (
                  <tr key={record.$id} className="border-t hover:bg-gray-50">

                    <td className="px-6 py-4 font-medium">
                      {record.employeeId}
                    </td>

                    <td className="px-6 py-4">
                      {record.employeeName}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {record.date}
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-medium">
  {record.checkIn || "--:--"}
</td>

<td className="px-6 py-4 text-gray-700 font-medium">
  {record.checkOut || "--:--"}
</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          record.status === "Present"
                            ? "bg-green-100 text-green-700"
                            : record.status === "Absent"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default AttendancePage;