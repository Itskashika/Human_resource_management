import { Routes, Route } from "react-router-dom";

import LoginChoice from "./pages/auth/LoginChoice";
import AdminLogin from "./pages/auth/AdminLogin";
import EmployeeLogin from "./pages/auth/EmployeeLogin";
import Register from "./pages/auth/Register";
import RegisterChoice from "./pages/auth/RegisterChoice";
import AdminKeyVerify from "./pages/auth/AdminKeyVerify";
import EmployeeRegister from "./pages/auth/EmployeeRegister";
import EmployeeCreateAccount from "./pages/auth/EmployeeCreateAccount";


import Dashboard from "./pages/dashboard/Dashboard";

import EmployeeList from "./pages/employee/EmployeeList";
import AddEmployee from "./pages/employee/AddEmployee";
import EditEmployee from "./pages/employee/EditEmployee";
import EmployeeDetails from "./pages/employee/EmployeeDetails";

import DashboardLayout from "./layouts/DashboardLayout";
import TestAppwrite from "./pages/TestAppwrite";
import ProtectedRoute from "./components/ProtectedRoute";
import DepartmentList from "./pages/department/DepartmentList";
import AttendancePage from "./pages/attendance/AttendancePage";
import LeaveManagement from "./pages/leave/LeaveManagement";
import PayrollPage from "./pages/payroll/PayrollPage";
import PayrollDetails from "./pages/payroll/PayrollDetails";
import HolidayPage from "./pages/holidays/HolidayPage";
//import ClearSession from "./pages/auth/ClearSession";

import EmployeeLayout from "./pages/employeePortal/EmployeeLayout";
import EmployeeDashboard from "./pages/employeePortal/EmployeeDashboard";
import MarkAttendance from "./pages/employeePortal/MarkAttendance";
import MyLeaves from "./pages/employeePortal/MyLeaves";
import MyPayroll from "./pages/employeePortal/MyPayroll";
import MyProfile from "./pages/employeePortal/MyProfile";



function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LoginChoice />} />
      <Route path="/login" element={<LoginChoice />} />
<Route path="/login/admin" element={<AdminLogin />} />
<Route path="/login/employee" element={<EmployeeLogin />} />
    
    <Route path="/register" element={<RegisterChoice />} />
<Route path="/register/employee" element={<EmployeeRegister />} />
<Route path="/register/admin-key" element={<AdminKeyVerify />} />
<Route path="/register/admin" element={<Register />} />
<Route
  path="/register/employee/create-account"
  element={<EmployeeCreateAccount />}
/>

      <Route path="/test" element={<TestAppwrite />} />


      {/* Dashboard Layout */}
     <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  }
>

        {/* Dashboard Home */}
        <Route index element={<Dashboard />} />
        <Route path="departments" element={<DepartmentList />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="leave" element={<LeaveManagement />} />
        <Route path="payroll" element={<PayrollPage />} />
        <Route path="payroll/:id" element={<PayrollDetails />} />
      <Route path="holidays" element={<HolidayPage />} />
      

        {/* Employee Routes */}
        <Route path="employees" element={<EmployeeList />} />
        <Route path="employees/add" element={<AddEmployee />} />
        
        
        <Route 
path="employees/edit/:id" 
element={<EditEmployee />} 
/>
       <Route
 path="employees/details/:id"
 element={<EmployeeDetails />}
/>

      </Route>
   <Route path="/employee" element={<EmployeeLayout />}>
  <Route index element={<EmployeeDashboard />} />
  <Route path="attendance" element={<MarkAttendance />} />
  <Route path="leaves" element={<MyLeaves />} />
  <Route path="payroll" element={<MyPayroll />} />
 <Route path="holidays" element={<HolidayPage isEmployee={true} />} />
  <Route path="profile" element={<MyProfile />} />
</Route>
    </Routes>
  );
}

export default App;