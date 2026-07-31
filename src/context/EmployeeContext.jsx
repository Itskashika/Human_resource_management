import { createContext, useEffect, useState } from "react";
import authService from "../appwrite/authService";
import employeeService from "../appwrite/employeeService";

const EmployeeContext = createContext();

export function EmployeeProvider({ children }) {
  // All employees (used by admin dashboard)
  const [employees, setEmployees] = useState([]);

  // Currently logged-in employee (used by employee portal)
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load current logged-in employee
  useEffect(() => {
    loadCurrentEmployee();
  }, []);

  // const loadCurrentEmployee = async () => {
  //   try {
  //     const user = await authService.getCurrentUser();

  //     if (!user) {
  //       setCurrentEmployee(null);
  //       return;
  //     }

  //     const allEmployees = await employeeService.getAllEmployees();

  //     // Match by email
  //     const employee = allEmployees.find(
  //       (emp) => emp.email?.toLowerCase() === user.email.toLowerCase()
  //     );

  //     setCurrentEmployee(employee || null);
  //   } catch (error) {
  //     console.error("Failed to load current employee:", error);
  //     setCurrentEmployee(null);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const loadCurrentEmployee = async () => {
  try {
    const user = await authService.getCurrentUser();

    console.log("Logged in Appwrite user:", user);

    if (!user) {
      console.log("No logged-in user found");
      setCurrentEmployee(null);
      return;
    }

    const allEmployees = await employeeService.getAllEmployees();

    console.log("All employees:", allEmployees);

    const employee = allEmployees.find(
      (emp) =>
        emp.email?.trim().toLowerCase() ===
        user.email?.trim().toLowerCase()
    );

    console.log("Matched employee:", employee);

    setCurrentEmployee(employee || null);
  } catch (error) {
    console.error("Failed to load current employee:", error);
    setCurrentEmployee(null);
  } finally {
    setLoading(false);
  }
};

  // Admin functions
  const addEmployee = (employee) => {
    console.log("Context received:", employee);

    setEmployees((prevEmployees) => [
      ...prevEmployees,
      employee,
    ]);
  };

  const deleteEmployee = (employeeId) => {
    setEmployees((prevEmployees) =>
      prevEmployees.filter(
        (employee) => employee.employeeId !== employeeId
      )
    );
  };

  const updateEmployee = (updatedEmployee) => {
    setEmployees((prevEmployees) =>
      prevEmployees.map((employee) =>
        employee.employeeId === updatedEmployee.employeeId
          ? updatedEmployee
          : employee
      )
    );

    // If the logged-in employee updated their own profile
    if (currentEmployee?.employeeId === updatedEmployee.employeeId) {
      setCurrentEmployee(updatedEmployee);
    }
  };

  return (
    <EmployeeContext.Provider
      value={{
        // Admin data
        employees,
        addEmployee,
        deleteEmployee,
        updateEmployee,

        // Employee portal data
        currentEmployee,
        loading,
        refreshCurrentEmployee: loadCurrentEmployee,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export default EmployeeContext;