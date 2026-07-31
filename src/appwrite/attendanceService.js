import { ID, Query } from "appwrite";
import { tablesDB, DATABASE_ID } from "./config";
import conf from "../conf/conf";

const TABLE_ID = conf.appwriteAttendanceTableId;

class AttendanceService {
  // Create attendance (Check In)
  async createAttendance(record) {
    return await tablesDB.createRow(
      DATABASE_ID,
      TABLE_ID,
      ID.unique(),
      {
        employeeId: record.employeeId,
        employeeName: record.employeeName,
        date: record.date,
        checkIn: record.checkIn,
        checkOut: "",
        status: "Present",
      }
    );
  }

  // Get all attendance records (Admin side)
  async getAllAttendance() {
    const response = await tablesDB.listRows(DATABASE_ID, TABLE_ID);
    return response.rows;
  }

  // Get today's attendance for a specific employee
  async getTodayAttendance(employeeId, date) {
    const response = await tablesDB.listRows(DATABASE_ID, TABLE_ID, [
      Query.equal("employeeId", employeeId),
      Query.equal("date", date),
    ]);

    return response.rows[0] || null;
  }

  // Update check-out time
  async markCheckOut(rowId, checkOutTime) {
    return await tablesDB.updateRow(
      DATABASE_ID,
      TABLE_ID,
      rowId,
      {
        checkOut: checkOutTime,
      }
    );
  }

  // Delete attendance record
  async deleteAttendance(rowId) {
    return await tablesDB.deleteRow(DATABASE_ID, TABLE_ID, rowId);
  }
}

const attendanceService = new AttendanceService();
export default attendanceService;