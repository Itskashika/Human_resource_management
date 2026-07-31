import { useEffect, useState } from "react";
import payrollService from "../../appwrite/payrollService";
import { Link } from "react-router-dom";

function PayrollPage() {
  const [payrollRecords, setPayrollRecords] = useState([]);

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    month: "",
    basicSalary: "",
    hra: "",
    travelAllowance: "",
    pfDeduction: "",
    taxDeduction: "",
    status: "Processing",
  });

  const [netSalary, setNetSalary] = useState(0);

  useEffect(() => {
    loadPayroll();
  }, []);

  // Auto calculate net salary
  useEffect(() => {
    const basic = Number(formData.basicSalary) || 0;
    const hra = Number(formData.hra) || 0;
    const travel = Number(formData.travelAllowance) || 0;
    const pf = Number(formData.pfDeduction) || 0;
    const tax = Number(formData.taxDeduction) || 0;

    const total = basic + hra + travel - pf - tax;
    setNetSalary(total);
  }, [formData]);

  const loadPayroll = async () => {
    try {
      const data = await payrollService.getAllPayroll();
      setPayrollRecords(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await payrollService.addPayroll({
        ...formData,
        basicSalary: Number(formData.basicSalary),
        hra: Number(formData.hra) || 0,
        travelAllowance: Number(formData.travelAllowance) || 0,
        pfDeduction: Number(formData.pfDeduction) || 0,
        taxDeduction: Number(formData.taxDeduction) || 0,
        netSalary: netSalary,
      });

      alert("Payroll record added successfully!");

      setFormData({
        employeeId: "",
        employeeName: "",
        month: "",
        basicSalary: "",
        hra: "",
        travelAllowance: "",
        pfDeduction: "",
        taxDeduction: "",
        status: "Processing",
      });

      setNetSalary(0);
      loadPayroll();
    } catch (error) {
      console.error(error);
      alert("Failed to add payroll record");
    }
  };

  const handleDelete = async (rowId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this payroll record?"
    );

    if (!confirmDelete) return;

    try {
      await payrollService.deletePayroll(rowId);
      alert("Payroll record deleted successfully!");
      loadPayroll();
    } catch (error) {
      console.error(error);
      alert("Failed to delete payroll record");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Payroll Management</h1>

      {/* Payroll Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-md p-6 mb-8"
      >
        <h2 className="text-xl font-semibold mb-6">Add Payroll Record</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            type="text"
            name="employeeId"
            placeholder="Employee ID"
            value={formData.employeeId}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="employeeName"
            placeholder="Employee Name"
            value={formData.employeeName}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="month"
            placeholder="Month (e.g., July 2026)"
            value={formData.month}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="number"
            name="basicSalary"
            placeholder="Basic Salary"
            value={formData.basicSalary}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="number"
            name="hra"
            placeholder="HRA"
            value={formData.hra}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="travelAllowance"
            placeholder="Travel Allowance"
            value={formData.travelAllowance}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="pfDeduction"
            placeholder="PF Deduction"
            value={formData.pfDeduction}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="taxDeduction"
            placeholder="Tax Deduction"
            value={formData.taxDeduction}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="Processing">Processing</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
          </select>
        </div>

        {/* Net Salary Display */}
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-green-700">
            Net Salary: ₹{netSalary.toLocaleString()}
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Basic + HRA + Travel - PF - Tax
          </p>
        </div>

        <button
          type="submit"
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          Save Payroll
        </button>
      </form>

      {/* Payroll Records Table */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Payroll Records</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2">Employee</th>
                <th className="border px-4 py-2">Month</th>
                <th className="border px-4 py-2">Basic</th>
                <th className="border px-4 py-2">Net Salary</th>
                <th className="border px-4 py-2">Status</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {payrollRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-8 text-gray-500"
                  >
                    No payroll records found
                  </td>
                </tr>
              ) : (
                payrollRecords.map((record) => (
                  <tr key={record.$id} className="text-center hover:bg-gray-50">
                    <td className="border px-4 py-2">
                      <div>
                        <p className="font-medium">{record.employeeName}</p>
                        <p className="text-sm text-gray-500">{record.employeeId}</p>
                      </div>
                    </td>

                    <td className="border px-4 py-2">{record.month}</td>

                    <td className="border px-4 py-2">
                      ₹{record.basicSalary?.toLocaleString()}
                    </td>

                    <td className="border px-4 py-2 font-semibold text-green-600">
                      ₹{record.netSalary?.toLocaleString()}
                    </td>

                    <td className="border px-4 py-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          record.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : record.status === "Processing"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="border px-4 py-2 space-x-2">
                     <Link
  to={`/dashboard/payroll/${record.$id}`}
  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 inline-block"
>
  View Details
</Link>

                      <button
                        onClick={() => handleDelete(record.$id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PayrollPage;