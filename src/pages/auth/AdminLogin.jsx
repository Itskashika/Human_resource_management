import { useState } from "react";
import authService from "../../appwrite/authService";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
  email: "",
  password: "",
});

const [errors, setErrors] = useState({});
const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value,
  });
};
const navigate = useNavigate();
const validateForm = () => {
  let newErrors = {};

  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  }

  if (!formData.password.trim()) {
    newErrors.password = "Password is required";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  try {
    await authService.login(
      formData.email,
      formData.password
    );

    alert("Login Successful!");

    navigate("/dashboard");

  }catch (error) {
  console.error(error);
  alert(error.message);
}
};
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          HRMS
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          HR Admin Login
        </p>

       <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
  type="email"
  name="email"
  value={formData.email}
  onChange={handleChange}
  placeholder="Enter your email"
  className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
{errors.email && (
  <p className="text-red-500 text-sm mt-1">
    {errors.email}
  </p>
)}
          </div>

          {/* Password */}

          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <div className="relative">

             <input
  type={showPassword ? "text" : "password"}
  name="password"
  value={formData.password}
  onChange={handleChange}
  placeholder="Enter your password"
  className="w-full border rounded-lg p-3 pr-16 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
{errors.password && (
  <p className="text-red-500 text-sm mt-1">
    {errors.password}
  </p>
)}

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-blue-600 font-medium"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;