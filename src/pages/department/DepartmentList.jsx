import { useEffect, useState } from "react";
import departmentService from "../../appwrite/departmentService";

function DepartmentList() {
  const [departments, setDepartments] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const loadDepartments = async () => {
    try {
      const data = await departmentService.getAllDepartments();
      setDepartments(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await departmentService.createDepartment(formData);

      alert("Department added successfully!");

      setFormData({
        name: "",
        description: "",
      });

      loadDepartments();
    } catch (error) {
      console.error(error);
      alert("Failed to add department");
    }
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Department Management
      </h1>

      {/* Add Department Form */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">

        <h2 className="text-xl font-semibold mb-4">
          Add Department
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            type="text"
            name="name"
            placeholder="Department Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition md:col-span-2"
          >
            Add Department
          </button>

        </form>
      </div>

      {/* Department Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">

        <table className="min-w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-6 py-3">Department</th>
              <th className="text-left px-6 py-3">Description</th>
            </tr>
          </thead>

          <tbody>
            {departments.length === 0 ? (
              <tr>
                <td colSpan="2" className="text-center py-6 text-gray-500">
                  No departments found
                </td>
              </tr>
            ) : (
              departments.map((dept) => (
                <tr key={dept.$id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">
                    {dept.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {dept.description || "No description"}
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default DepartmentList;