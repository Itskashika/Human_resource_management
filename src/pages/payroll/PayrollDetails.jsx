import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import payrollService from "../../appwrite/payrollService";

function PayrollDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [payroll, setPayroll] = useState(null);

  useEffect(() => {
    loadPayrollDetails();
  }, []);

  const loadPayrollDetails = async () => {
    try {
      const records = await payrollService.getAllPayroll();
      const record = records.find((item) => item.$id === id);
      setPayroll(record);
    } catch (error) {
      console.error(error);
    }
  };

  if (!payroll) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading payroll details...
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-xl shadow-md p-8 max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Payroll Details</h1>
            <p className="text-gray-500 mt-1">Salary breakdown and payment information</p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            Back
          </button>
        </div>

        {/* Employee Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="border rounded-lg p-4">
            <p className="text-sm text-gray-500">Employee ID</p>
            <p className="font-semibold text-lg">{payroll.employeeId}</p>
          </div>

          <div className="border rounded-lg p-4">
            <p className="text-sm text-gray-500">Employee Name</p>
            <p className="font-semibold text-lg">{payroll.employeeName}</p>
          </div>

          <div className="border rounded-lg p-4">
            <p className="text-sm text-gray-500">Payroll Month</p>
            <p className="font-semibold text-lg">{payroll.month}</p>
          </div>

          <div className="border rounded-lg p-4">
            <p className="text-sm text-gray-500">Payment Status</p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-1 ${
                payroll.status === "Paid"
                  ? "bg-green-100 text-green-700"
                  : payroll.status === "Processing"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {payroll.status}
            </span>
          </div>
        </div>

        {/* Salary Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Earnings */}
          <div className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Earnings</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Basic Salary</span>
                <span className="font-medium">₹{payroll.basicSalary?.toLocaleString()}</span>
              </div>

              <div className="flex justify-between">
                <span>HRA</span>
                <span className="font-medium">₹{payroll.hra?.toLocaleString()}</span>
              </div>

              <div className="flex justify-between">
                <span>Travel Allowance</span>
                <span className="font-medium">₹{payroll.travelAllowance?.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Deductions */}
          <div className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-red-700">Deductions</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>PF Deduction</span>
                <span className="font-medium">₹{payroll.pfDeduction?.toLocaleString()}</span>
              </div>

              <div className="flex justify-between">
                <span>Tax Deduction</span>
                <span className="font-medium">₹{payroll.taxDeduction?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Net Salary */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6 text-center">
          <p className="text-sm text-gray-600 mb-2">Net Salary Payable</p>
          <h2 className="text-4xl font-bold text-green-700">
            ₹{payroll.netSalary?.toLocaleString()}
          </h2>
        </div>

      </div>
    </div>
  );
}

export default PayrollDetails;