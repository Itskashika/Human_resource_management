import { useContext, useEffect, useState } from "react";
import EmployeeContext from "../../context/EmployeeContext";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaIdBadge,
} from "react-icons/fa";

function MyProfile() {
  const { currentEmployee, loading } = useContext(EmployeeContext);

  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (currentEmployee) {
      setProfile(currentEmployee);
    }
  }, [currentEmployee]);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-6 text-center text-red-500">
        Employee profile not found. Please contact HR.
      </div>
    );
  }
const handleChange = (e) => {
  setProfile({
    ...profile,
    [e.target.name]: e.target.value,
  });
};

  const handleSave = () => {
    // Later: save to Appwrite employee table
    setEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
          <p className="text-gray-500 mt-1">
            View and update your personal information
          </p>
        </div>

        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition font-medium"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={() => setEditing(false)}
              className="px-5 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition font-medium"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
          <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-4xl font-bold">
           {profile.firstName?.charAt(0) || profile.name?.charAt(0) || "E"}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {profile.name || `${profile.firstName || ""} ${profile.lastName || ""}`.trim()}
            </h2>
            <p className="text-gray-600 mt-1">{profile.designation}</p>
            <p className="text-gray-500 text-sm mt-1">{profile.department}</p>
          </div>
        </div>

        {/* Profile Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Employee ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaIdBadge className="inline mr-2 text-blue-500" />
              Employee ID
            </label>
            <input
              type="text"
              value={profile.employeeId}
              disabled
              className="w-full border rounded-xl px-4 py-3 bg-gray-100 text-gray-600"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaEnvelope className="inline mr-2 text-blue-500" />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              disabled={!editing}
              className={`w-full border rounded-xl px-4 py-3 ${
                editing ? "focus:ring-2 focus:ring-blue-500 outline-none" : "bg-gray-50"
              }`}
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaPhone className="inline mr-2 text-blue-500" />
              Phone Number
            </label>
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              disabled={!editing}
              className={`w-full border rounded-xl px-4 py-3 ${
                editing ? "focus:ring-2 focus:ring-blue-500 outline-none" : "bg-gray-50"
              }`}
            />
          </div>

          {/* Emergency Contact */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaPhone className="inline mr-2 text-red-500" />
              Emergency Contact
            </label>
            <input
              type="text"
              name="emergencyContact"
              value={profile.emergencyContact}
              onChange={handleChange}
              disabled={!editing}
              className={`w-full border rounded-xl px-4 py-3 ${
                editing ? "focus:ring-2 focus:ring-blue-500 outline-none" : "bg-gray-50"
              }`}
            />
          </div>
        </div>

        {/* Address */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaMapMarkerAlt className="inline mr-2 text-blue-500" />
            Address
          </label>
          <textarea
            name="address"
            value={profile.address}
            onChange={handleChange}
            disabled={!editing}
            rows="3"
            className={`w-full border rounded-xl px-4 py-3 resize-none ${
              editing ? "focus:ring-2 focus:ring-blue-500 outline-none" : "bg-gray-50"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export default MyProfile;