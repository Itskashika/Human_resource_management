import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import employeeService from "../../appwrite/employeeService";
import departmentService from "../../appwrite/departmentService";


function EditEmployee() {

  const { id } = useParams();
  const navigate = useNavigate();
const [departments, setDepartments] = useState([]);

 const [employee, setEmployee] = useState({
  employeeId: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  employmentType: "",
  status: ""
});
useEffect(() => {
  loadEmployee();
}, []);

const loadEmployee = async () => {
  try {
    const data = await employeeService.getEmployee(id);
    setEmployee(data);
  } catch (error) {
    console.error(error);
  }
};



  const [errors, setErrors] = useState({});



  const handleChange = (e) => {

    const { name, value } = e.target;


    setEmployee({
      ...employee,
      [name]: value
    });

  };



  const validateForm = () => {

    let newErrors = {};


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
    await employeeService.updateEmployee(id, employee);

    alert("Employee Updated Successfully!");

    navigate("/dashboard/employees");
  } catch (error) {
    console.error(error);

    alert("Failed to update employee.");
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


      <h1 className="text-3xl font-bold mb-6">
        Edit Employee
      </h1>



      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md"
      >



        {/* Employee ID */}

        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Employee ID
          </label>


          <input
            type="text"
            value={employee.employeeId}
            disabled
            className="w-full border p-2 rounded bg-gray-100"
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
            className="w-full border p-2 rounded"
          />


          {errors.firstName && (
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
            className="w-full border p-2 rounded"
          />


          {errors.email && (
            <p className="text-red-500 text-sm">
              {errors.email}
            </p>
          )}

        </div>





        {/* Phone */}

        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Phone Number
          </label>


          <input
            type="tel"
            name="phone"
            value={employee.phone}
            onChange={handleChange}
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
          className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700"
        >
          Update Employee
        </button>


      </form>


    </div>

  );
}


export default EditEmployee;