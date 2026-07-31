import { Link } from "react-router-dom";
import { FaUserTie, FaUser } from "react-icons/fa";

function RegisterChoice() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Create an Account</h1>
          <p className="text-gray-500 mt-2">
            Choose how you want to register in the HRMS portal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Employee Register */}
          <Link
            to="/register/employee"
            className="group border border-gray-200 rounded-2xl p-8 hover:border-blue-400 hover:shadow-md transition"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-105 transition">
              <FaUser className="text-3xl" />
            </div>

            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Employee Register
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Register as an employee using your Employee ID and company email.
              Your account must be approved by HR before registration.
            </p>

            <div className="mt-6 text-blue-600 font-medium">
              Continue as Employee →
            </div>
          </Link>

          {/* Admin Register */}
          <Link
            to="/register/admin-key"
            className="group border border-gray-200 rounded-2xl p-8 hover:border-purple-400 hover:shadow-md transition"
          >
            <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6 group-hover:scale-105 transition">
              <FaUserTie className="text-3xl" />
            </div>

            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Admin Register
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Register as an HR administrator. A valid admin secret key is required
              before you can create an admin account.
            </p>

            <div className="mt-6 text-purple-600 font-medium">
              Continue as Admin →
            </div>
          </Link>
        </div>

        <div className="text-center mt-8 pt-6 border-t border-gray-100">
          <p className="text-gray-600">
            Already have an account?
            <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium ml-1">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterChoice;