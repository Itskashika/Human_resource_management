import { ID } from "appwrite";
import { tablesDB, DATABASE_ID } from "./config";
import conf from "../conf/conf";

const TABLE_ID = conf.appwriteLeaveTableId;
class LeaveService {
  // Create leave request
  async createLeaveRequest(data) {
    return await tablesDB.createRow(
      DATABASE_ID,
      TABLE_ID,
      ID.unique(),
      data
    );
  }

  // Get all leave requests
  async getAllLeaveRequests() {
    const response = await tablesDB.listRows(DATABASE_ID, TABLE_ID);
    return response.rows;
  }

  // Update leave status
  async updateLeaveStatus(rowId, status) {
    return await tablesDB.updateRow(
      DATABASE_ID,
      TABLE_ID,
      rowId,
      { status }
    );
  }
}

const leaveService = new LeaveService();
export default leaveService;