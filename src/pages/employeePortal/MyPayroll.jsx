
import payrollService from "../../appwrite/payrollService";
import { FaMoneyBillWave, FaReceipt, FaDownload } from "react-icons/fa";
import { useContext, useEffect, useMemo, useState } from "react";
import EmployeeContext from "../../context/EmployeeContext";

function MyPayroll() {
  const { currentEmployee, loading } = useContext(EmployeeContext);

  const [payrollRecords, setPayrollRecords] = useState([]);
 const [loadingPayroll, setLoadingPayroll] = useState(false);

 useEffect(() => {
  if (currentEmployee) {
    loadMyPayroll();
  }
}, [currentEmployee]);

  const loadMyPayroll = async () => {
    try {
      setLoadingPayroll(true);

      const data = await payrollService.getAllPayroll();

      // Filter only this employee's payroll
      const myPayroll = data.filter(
        (record) => record.employeeId === currentEmployee.employeeId
      );

      setPayrollRecords(myPayroll);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingPayroll(false);
    }
  };

  // Latest payroll record
  const latestPayroll = useMemo(() => {
    if (payrollRecords.length === 0) return null;
    return payrollRecords[0];
  }, [payrollRecords]);

  if (loading) {
  return (
    <div className="p-6 text-center text-gray-500">
      Loading employee data...
    </div>
  );
}

if (!currentEmployee) {
  return (
    <div className="p-6 text-center text-red-500">
      Employee not found. Please contact HR.
    </div>
  );
}

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">My Payroll</h1>
        <p className="text-gray-500 mt-1">
          View your salary records and payment details
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
              <FaMoneyBillWave className="text-xl" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Net Salary</p>
              <h2 className="text-3xl font-bold text-green-600 mt-1">
                ₹{latestPayroll?.netSalary?.toLocaleString() || "0"}
              </h2>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <FaReceipt className="text-xl" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Payroll Month</p>
              <h2 className="text-2xl font-bold text-blue-600 mt-1">
                {latestPayroll?.month || "--"}
              </h2>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <FaMoneyBillWave className="text-xl" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Basic Salary</p>
              <h2 className="text-3xl font-bold text-purple-600 mt-1">
                ₹{latestPayroll?.basicSalary?.toLocaleString() || "0"}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Payroll History */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-gray-800">Payroll History</h2>

          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {payrollRecords.length} records
          </span>
        </div>

        {loadingPayroll ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-3">Loading payroll records...</p>
          </div>
        ) : payrollRecords.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No payroll records found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200 text-left">
                  <th className="py-3 px-4 font-semibold text-gray-700">Month</th>
                  <th className="py-3 px-4 font-semibold text-gray-700">Basic Salary</th>
                  <th className="py-3 px-4 font-semibold text-gray-700">Net Salary</th>
                  <th className="py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="py-3 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>

              <tbody>
                {payrollRecords.map((record) => (
                  <tr key={record.$id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 font-medium text-gray-800">
                      {record.month}
                    </td>

                    <td className="py-4 px-4 text-gray-700">
                      ₹{record.basicSalary?.toLocaleString()}
                    </td>

                    <td className="py-4 px-4 font-semibold text-green-700">
                      ₹{record.netSalary?.toLocaleString()}
                    </td>

                    <td className="py-4 px-4">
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

                    <td className="py-4 px-4">
                      <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-100 text-sm font-medium">
                        <FaDownload />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyPayroll;