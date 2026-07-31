import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import employeeService from "../../appwrite/employeeService";


function EmployeeDetails() {

  const { id } = useParams();

  const navigate = useNavigate();
const [employee, setEmployee] = useState(null);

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


  if (!employee) {

    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-red-500">
          Employee Not Found
        </h1>
      </div>
    );

  }


  return (

    <div className="p-6 bg-gray-100 min-h-screen">


      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Employee Profile
        </h1>


        <button
          onClick={() => navigate("/dashboard/employees")}
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Back
        </button>

      </div>





      {/* Profile Card */}

      <div className="bg-white rounded-xl shadow-lg p-8">



        {/* Top Section */}

        <div className="flex items-center gap-6 border-b pb-6">


          {/* Avatar */}

          <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">

            {employee.firstName.charAt(0)}

          </div>




          <div>

            <h2 className="text-2xl font-bold">

              {employee.firstName} {employee.lastName}

            </h2>


            <p className="text-gray-500">

              {employee.designation}

            </p>



            <span
              className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium
              
              ${
                employee.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
              }

              `}
            >

              {employee.status}

            </span>


          </div>


        </div>





        {/* Details Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">


          <Info
            label="Employee ID"
            value={employee.employeeId}
          />


          <Info
            label="Email"
            value={employee.email}
          />


          <Info
            label="Phone"
            value={employee.phone}
          />


          <Info
            label="Department"
            value={employee.department}
          />


          <Info
            label="Designation"
            value={employee.designation}
          />


          <Info
            label="Employment Type"
            value={employee.employmentType}
          />


        </div>



      </div>


    </div>

  );

}



function Info({label,value}) {

  return (

    <div className="bg-gray-50 p-4 rounded-lg">

      <p className="text-gray-500 text-sm">
        {label}
      </p>


      <p className="font-semibold text-lg">
        {value || "N/A"}
      </p>


    </div>

  );

}



export default EmployeeDetails;