import { ID } from "appwrite";
import { tablesDB, DATABASE_ID } from "./config";
import conf from "../conf/conf";

const TABLE_ID = conf.appwriteDepartmentsTableId;

class DepartmentService {
  async createDepartment(department) {
    return await tablesDB.createRow(
      DATABASE_ID,
      TABLE_ID,
      ID.unique(),
      department
    );
  }

  async getAllDepartments() {
    const response = await tablesDB.listRows(DATABASE_ID, TABLE_ID);
    return response.rows;
  }

  async updateDepartment(rowId, department) {
    return await tablesDB.updateRow(
      DATABASE_ID,
      TABLE_ID,
      rowId,
      department
    );
  }

  async deleteDepartment(rowId) {
    return await tablesDB.deleteRow(DATABASE_ID, TABLE_ID, rowId);
  }
}

const departmentService = new DepartmentService();
export default departmentService;