import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import employeeService from "../../appwrite/employeeService";

function EmployeeRegister() {
  const navigate = useNavigate();

  const [employeeId, setEmployeeId] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verifiedEmployee, setVerifiedEmployee] = useState(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const employee = await employeeService.getEmployeeByEmployeeId(employeeId);

      if (!employee) {
        setError(
          "You are not registered by HR. Please contact the HR department."
        );
        return;
      }

      if (employee.email !== email) {
        setError("Email does not match HR records.");
        return;
      }

      setVerifiedEmployee(employee);
    } catch (err) {
      console.error(err);
      setError("Failed to verify employee. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md">
        <Link
          to="/register"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6"
        >
          <FaArrowLeft />
          Back
        </Link>

        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-4">
            <FaUser className="text-3xl" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">Employee Verification</h1>
          <p className="text-gray-500 mt-2">
            Verify your Employee ID and company email before creating an account
          </p>
        </div>

        {!verifiedEmployee ? (
          <form onSubmit={handleVerify} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Employee ID
              </label>
              <input
                type="text"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value.toUpperCase())}
                placeholder="EMP001"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john.doe@company.com"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-medium disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify Employee"}
            </button>
          </form>
        ) : (
          <div className="text-center space-y-5">
            <div className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto">
              <FaCheckCircle className="text-5xl" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800">Verification Successful</h2>
              <p className="text-gray-600 mt-2">
                Welcome {verifiedEmployee.firstName} {verifiedEmployee.lastName}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 text-left">
              <p><span className="font-medium">Employee ID:</span> {verifiedEmployee.employeeId}</p>
              <p><span className="font-medium">Department:</span> {verifiedEmployee.department}</p>
              <p><span className="font-medium">Designation:</span> {verifiedEmployee.designation}</p>
            </div>

            <button
              onClick={() => navigate("/register/employee/create-account")}
              className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition font-medium"
            >
              Continue to Create Account
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeRegister;