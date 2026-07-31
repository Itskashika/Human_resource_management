const conf = {
   appwriteEndpoint: String(import.meta.env.VITE_APPWRITE_ENDPOINT),
  appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
  appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),

  appwritePayrollTableId: String(
    import.meta.env.VITE_APPWRITE_PAYROLL_TABLE_ID
  ),

  appwriteLeaveTableId: String(
    import.meta.env.VITE_APPWRITE_LEAVE_TABLE_ID
  ),

  appwriteAttendanceTableId: String(
    import.meta.env.VITE_APPWRITE_ATTENDANCE_TABLE_ID
  ),

  appwriteDepartmentsTableId: String(
    import.meta.env.VITE_APPWRITE_DEPARTMENTS_TABLE_ID
  ),

  appwriteEmployeesTableId: String(
    import.meta.env.VITE_APPWRITE_EMPLOYEES_TABLE_ID
  ),
};

export default conf;