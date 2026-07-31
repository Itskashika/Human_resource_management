import { useContext, useEffect, useState } from "react";
import attendanceService from "../../appwrite/attendanceService";
import EmployeeContext from "../../context/EmployeeContext";

function MarkAttendance() {
  const { currentEmployee, loading } = useContext(EmployeeContext);

  const today = new Date().toISOString().split("T")[0];

  const [attendance, setAttendance] = useState({
    checkedIn: false,
    checkedOut: false,
    checkInTime: "",
    checkOutTime: "",
    rowId: "",
  });

  // Load today's attendance from Appwrite
  useEffect(() => {
    if (currentEmployee) {
      loadTodayAttendance();
    }
  }, [currentEmployee]);

  const loadTodayAttendance = async () => {
    try {
      const record = await attendanceService.getTodayAttendance(
        currentEmployee.employeeId,
        today
      );

      if (record) {
        setAttendance({
          checkedIn: !!record.checkIn,
          checkedOut: !!record.checkOut,
          checkInTime: record.checkIn || "",
          checkOutTime: record.checkOut || "",
          rowId: record.$id,
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleCheckIn = async () => {
    try {
      const currentTime = getCurrentTime();

      const record = await attendanceService.createAttendance({
        employeeId: currentEmployee.employeeId,
        employeeName: `${currentEmployee.firstName || ""} ${currentEmployee.lastName || ""}`.trim(),
        date: today,
        checkIn: currentTime,
      });

      setAttendance({
        checkedIn: true,
        checkedOut: false,
        checkInTime: currentTime,
        checkOutTime: "",
        rowId: record.$id,
      });

     alert(
  `Check In marked for ${currentEmployee.firstName} ${currentEmployee.lastName}`
);
    } catch (error) {
      console.error(error);
      alert("Failed to mark check in");
    }
  };

  const handleCheckOut = async () => {
    try {
      const currentTime = getCurrentTime();

      await attendanceService.markCheckOut(attendance.rowId, currentTime);

      setAttendance((prev) => ({
        ...prev,
        checkedOut: true,
        checkOutTime: currentTime,
      }));

     alert(
  `Check In marked for ${currentEmployee.firstName} ${currentEmployee.lastName}`
);
    } catch (error) {
      console.error(error);
      alert("Failed to mark check out");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading attendance...
      </div>
    );
  }

  // Employee not found
  if (!currentEmployee) {
    return (
      <div className="p-6 text-center text-red-500">
        Employee not found. Please contact HR.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Mark Attendance</h1>
          <p className="text-gray-500 mt-1">
            Mark your attendance for today
          </p>
        </div>

        <div className="text-right">
          <p className="font-semibold text-gray-800">{currentEmployee.name}</p>
          <p className="text-sm text-gray-500">{currentEmployee.employeeId}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <p className="text-gray-500 mb-2">Today</p>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </h2>

        {!attendance.checkedIn ? (
          <button
            onClick={handleCheckIn}
            className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 font-semibold transition"
          >
            Check In
          </button>
        ) : !attendance.checkedOut ? (
          <button
            onClick={handleCheckOut}
            className="bg-red-600 text-white px-8 py-3 rounded-xl hover:bg-red-700 font-semibold transition"
          >
            Check Out
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-100 text-green-700 font-semibold border border-green-200">
            Attendance completed for today
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm text-gray-500 mb-2">Check In Time</p>
          <p className="text-3xl font-bold text-green-600">
            {attendance.checkInTime || "--:--"}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm text-gray-500 mb-2">Check Out Time</p>
          <p className="text-3xl font-bold text-red-600">
            {attendance.checkOutTime || "--:--"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MarkAttendance;