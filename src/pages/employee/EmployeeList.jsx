import { Link, useSearchParams } from "react-router-dom";

import { useEffect, useState } from "react";
import employeeService from "../../appwrite/employeeService";

function EmployeeList() {
   const [searchParams] = useSearchParams();
  const initialStatus = searchParams.get("status") || "";

     const [employees, setEmployees] = useState([]);
     const [search, setSearch] = useState("");
     const [departmentFilter, setDepartmentFilter] = useState("");
     const [statusFilter, setStatusFilter] = useState(initialStatus);
    


    useEffect(() => {
  loadEmployees();
}, []);

const loadEmployees = async () => {
  try {
    const data = await employeeService.getAllEmployees();
    setEmployees(data);
  } catch (error) {
    console.error(error);
  }
};
const handleDelete = async (rowId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this employee?"
  );

  if (!confirmDelete) return;

  try {
    await employeeService.deleteEmployee(rowId);

    alert("Employee deleted successfully!");

    loadEmployees(); // Refresh the list
  } catch (error) {
    console.error(error);
    alert("Failed to delete employee.");
  }
};

    console.log("Employee List Data:", employees);

    const filteredEmployees = employees.filter((employee)=>{


  const matchesSearch =
    employee.firstName
    .toLowerCase()
    .includes(search.toLowerCase())
    ||
    employee.lastName
    .toLowerCase()
    .includes(search.toLowerCase())
    ||
    employee.employeeId
    .toLowerCase()
    .includes(search.toLowerCase());



  const matchesDepartment =
    departmentFilter === ""
    ||
    employee.department === departmentFilter;



  const matchesStatus =
    statusFilter === ""
    ||
    employee.status === statusFilter;



  return (
    matchesSearch &&
    matchesDepartment &&
    matchesStatus
  );


});

 return (
  
  <div className="p-6">
 
    <div className="flex justify-between items-center mb-6">
  <h1 className="text-3xl font-bold">
    Employee List
  </h1>

  <Link
    to="/dashboard/employees/add"
    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
  >
    + Add Employee
  </Link>
</div>
<div className="flex gap-4 mb-6">


<input

type="text"

placeholder="Search employee..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

className="border p-2 rounded w-80"

/>



<select

value={departmentFilter}

onChange={(e)=>setDepartmentFilter(e.target.value)}

className="border p-2 rounded"

>

<option value="">
All Departments
</option>

<option value="IT">
IT
</option>

<option value="HR">
HR
</option>

<option value="Finance">
Finance
</option>

<option value="Marketing">
Marketing
</option>

</select>




<select

value={statusFilter}

onChange={(e)=>setStatusFilter(e.target.value)}

className="border p-2 rounded"

>

<option value="">
All Status
</option>

<option value="Active">
Active
</option>

<option value="Inactive">
Inactive
</option>


</select>


</div>

    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 bg-white shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2">Employee ID</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Department</th>
            <th className="border px-4 py-2">Designation</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
  {
  filteredEmployees.length === 0 ? (

<tr>

<td
colSpan="6"
className="text-center py-10"
>

<div>

<h2 className="text-xl font-semibold">
No Employees Found
</h2>

<p className="text-gray-500 mt-2">
Try adding a new employee
</p>

</div>

</td>

</tr>


) : (

  filteredEmployees.map((employee) => (

    <tr
      key={employee.$id}
      className="text-center hover:bg-gray-100"
    >

      {/* Employee ID */}
      <td className="border px-4 py-2">
        {employee.employeeId}
      </td>


      {/* Full Name */}
      <td className="border px-4 py-2">
        {employee.firstName} {employee.lastName}
      </td>


      {/* Department */}
      <td className="border px-4 py-2">
        {employee.department}
      </td>


      {/* Designation */}
      <td className="border px-4 py-2">
        {employee.designation}
      </td>


      {/* Status */}
      <td className="border px-4 py-2">
        {employee.status}
      </td>


      {/* Actions */}
      <td className="border px-4 py-2 space-x-2">

       <Link
  to={`/dashboard/employees/details/${employee.$id}`}
  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
>
  View
</Link>

<Link
  to={`/dashboard/employees/edit/${employee.$id}`}
  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
>
  Edit
</Link>


       <button
  onClick={() => handleDelete(employee.$id)}
  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
>
  Delete
</button>
      </td>


    </tr>

  ))
)
}
</tbody>
      </table>
    </div>
  </div>
);
}

export default EmployeeList;