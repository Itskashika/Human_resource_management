import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaShieldAlt, FaArrowLeft } from "react-icons/fa";

function AdminKeyVerify() {
  const [secretKey, setSecretKey] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Temporary secret key (later move to .env)
  const ADMIN_SECRET = "HRMS_ADMIN_2026";

  const handleVerify = (e) => {
    e.preventDefault();

    if (secretKey.trim() === ADMIN_SECRET) {
      setError("");
      navigate("/register/admin");
    } else {
      setError("Invalid admin secret key");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md">
        {/* Back */}
        <Link
          to="/register"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6"
        >
          <FaArrowLeft />
          Back
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-4">
            <FaShieldAlt className="text-3xl" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">Admin Verification</h1>
          <p className="text-gray-500 mt-2">
            Enter the admin secret key to continue with administrator registration
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleVerify} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Secret Admin Key
            </label>

            <input
              type="password"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              placeholder="Enter secret key"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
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
            className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition font-medium"
          >
            Verify & Continue
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-6">
          Only authorized HR personnel can create administrator accounts.
        </p>
      </div>
    </div>
  );
}

export default AdminKeyVerify;