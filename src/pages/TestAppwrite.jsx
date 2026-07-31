import { useState } from "react";
import employeeService from "../appwrite/employeeService";

function TestAppwrite() {
  const [employees, setEmployees] = useState([]);

  const handleFetch = async () => {
    try {
      const response = await employeeService.getEmployees();

      console.log("Appwrite Response:", response);

      // For the new TablesDB API
      setEmployees(response.rows || []);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Test Appwrite Connection
      </h1>

      <button
        onClick={handleFetch}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Fetch Employees
      </button>

      <p className="mt-4">
        Total Employees: {employees.length}
      </p>
    </div>
  );
}

export default TestAppwrite;