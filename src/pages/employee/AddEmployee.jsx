import { useState, useContext , useEffect } from "react";
import EmployeeContext from "../../context/EmployeeContext";
import employeeService from "../../appwrite/employeeService";
import departmentService from "../../appwrite/departmentService";
function AddEmployee() {
    const { addEmployee } = useContext(EmployeeContext);
  const [employee, setEmployee] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    employmentType: "",
    status: "",
  });
  const [errors, setErrors] = useState({});
  const [departments, setDepartments] = useState([]);

  const handleChange = (e) => {

  const {name,value} = e.target;

  setEmployee({
    ...employee,
    [name]: value,
  });

};
const validateForm = () => {

  let newErrors = {};


  if (!employee.employeeId) {
    newErrors.employeeId = "Employee ID is required";
  }


  if (!employee.firstName) {
    newErrors.firstName = "First name is required";
  }


  if (!employee.email) {
    newErrors.email = "Email is required";
  }


  if (!employee.department) {
    newErrors.department = "Department is required";
  }


  setErrors(newErrors);


  return Object.keys(newErrors).length === 0;
};
const handleSubmit = async (e) => {
  e.preventDefault();

  const isValid = validateForm();

  if (!isValid) {
    return;
  }

  try {
    const response = await employeeService.createEmployee(employee);

    console.log("Employee Saved:", response);

    alert("Employee Added Successfully!");
  } catch (error) {
    console.error(error);

    alert("Failed to add employee.");
  }
};
useEffect(() => {
  loadDepartments();
}, []);

const loadDepartments = async () => {
  try {
    const data = await departmentService.getAllDepartments();
    setDepartments(data);
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="p-6">

      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6">
        Add Employee
      </h1>


      {/* Form Card */}
      <form 
        onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md">


        {/* Employee ID */}
        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Employee ID
          </label>

         <input
 type="text"
 name="employeeId"
 value={employee.employeeId}
 onChange={handleChange}
 placeholder="Enter employee ID"
 className="w-full border p-2 rounded"
/>

        </div>



        {/* First Name */}
        <div className="mb-4">

          <label className="block mb-2 font-medium">
            First Name
          </label>
          
            <input
 type="text"
 name="firstName"
 value={employee.firstName}
 onChange={handleChange}
 placeholder="Enter first name"
 className="w-full border p-2 rounded"
/>
{errors.email && (
  <p className="text-red-500 text-sm">
    {errors.firstName}
  </p>
)}

        </div>



        {/* Last Name */}
        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Last Name
          </label>

          <input
 type="text"
 name="lastName"
 value={employee.lastName}
 onChange={handleChange}
 placeholder="Enter last name"
 className="w-full border p-2 rounded"
/>

        </div>



        {/* Email */}
        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Email
          </label>

          <input
  type="email"
  name="email"
  value={employee.email}
  onChange={handleChange}
  placeholder="Enter email address"
  className="w-full border p-2 rounded"
/>
{errors.email && (
  <p className="text-red-500 text-sm">
    {errors.email}
  </p>
)}

        </div>



        {/* Phone Number */}
        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Phone Number
          </label>

          <input
  type="tel"
  name="phone"
  value={employee.phone}
  onChange={handleChange}
  placeholder="Enter phone number"
  className="w-full border p-2 rounded"
/>

        </div>
        {/* Department */}
<div className="mb-4">

  <label className="block mb-2 font-medium">
    Department
  </label>

<select
  name="department"
  value={employee.department}
  onChange={handleChange}
  className="w-full border p-2 rounded"
>
  <option value="">Select Department</option>

  {departments.map((dept) => (
    <option key={dept.$id} value={dept.name}>
      {dept.name}
    </option>
  ))}
</select>

</div>
{/* Designation */}
<div className="mb-4">

  <label className="block mb-2 font-medium">
    Designation
  </label>

 <input
  type="text"
  name="designation"
  value={employee.designation}
  onChange={handleChange}
  placeholder="Enter designation"
  className="w-full border p-2 rounded"
/>

</div>
{/* Employment Type */}
<div className="mb-4">

  <label className="block mb-2 font-medium">
    Employment Type
  </label>

  <select
  name="employmentType"
  value={employee.employmentType}
  onChange={handleChange}
  className="w-full border p-2 rounded"
>

  <option value="">
    Select Type
  </option>

  <option value="Full Time">
    Full Time
  </option>

  <option value="Part Time">
    Part Time
  </option>

  <option value="Contract">
    Contract
  </option>

  <option value="Intern">
    Intern
  </option>

</select>
</div>
{/* Status */}
<div className="mb-4">

  <label className="block mb-2 font-medium">
    Status
  </label>

    <select
  name="status"
  value={employee.status}
  onChange={handleChange}
  className="w-full border p-2 rounded"
>

  <option value="">
    Select Status
  </option>

  <option value="Active">
    Active
  </option>

  <option value="Inactive">
    Inactive
  </option>

</select>

</div>

<button
  type="submit"
  className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
>
  Save Employee
</button>

      </form>

    </div>
  );
}

export default AddEmployee;