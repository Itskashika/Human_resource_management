import { tablesDB, DATABASE_ID } from "./config";
import { ID, Query } from "appwrite";
import conf from "../conf/conf";

const TABLE_ID = conf.appwritePayrollTableId;

class PayrollService {
  // Add payroll record
  async addPayroll(data) {
    return await tablesDB.createRow(
      DATABASE_ID,
      TABLE_ID,
      ID.unique(),
      data
    );
  }

  // Get all payroll records
  async getAllPayroll() {
    const response = await tablesDB.listRows(
      DATABASE_ID,
      TABLE_ID,
      [Query.orderDesc("$createdAt")]
    );

    return response.rows;
  }

  // Delete payroll record
  async deletePayroll(rowId) {
    return await tablesDB.deleteRow(
      DATABASE_ID,
      TABLE_ID,
      rowId
    );
  }
}

const payrollService = new PayrollService();
export default payrollService;