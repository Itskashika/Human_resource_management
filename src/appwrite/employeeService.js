import { ID } from "appwrite";
import { tablesDB, DATABASE_ID } from "./config";
import conf from "../conf/conf";

const TABLE_ID = conf.appwriteEmployeesTableId;

class EmployeeService {

         async getEmployees() {

    return await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
    });

  }
  async getAllEmployees() {
  const response = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
  });

  return response.rows;
}
async getEmployee(rowId) {
  return await tablesDB.getRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: rowId,
  });
}
  async createEmployee(employee) {
  return await tablesDB.createRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: ID.unique(),
    data: employee,
  });
}
async updateEmployee(rowId, employee) {
  return await tablesDB.updateRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: rowId,
    data: employee,
  });
}
async deleteEmployee(rowId) {
  return await tablesDB.deleteRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: rowId,
  });
}
  async getEmployeeByEmployeeId(employeeId) {
    const employees = await this.getAllEmployees();
    return employees.find((emp) => emp.employeeId === employeeId);
  }
}

const employeeService = new EmployeeService();

export default employeeService;