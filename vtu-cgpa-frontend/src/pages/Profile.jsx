import { HomeIcon, RefreshCw, Pencil } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api";
import ResetPasswordModal from "../components/ResetPasswordModal";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);

  const [form, setForm] = useState({
    name: "",
    branch: ""
  });

  // ✅ Sync form when user loads / updates
  useEffect(() => {
    if (user) {
      setForm({
        name: user.name,
        branch: user.branch
      });
    }
  }, [user]);

  const handleSave = async () => {
    try {
      setLoading(true);

      const res = await api.put("/auth/update-profile", {
        name: form.name,
        branch: form.branch
      });

      // ✅ Update AuthContext (NO token touch)
      updateUser(res.data.user);

      toast.success("Profile updated successfully ✅");
      setEdit(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  // Safety render (should never happen if route is protected)
  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-30">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/">
          <HomeIcon size={18} color="#007bff" />
        </Link>

        <span>Profile</span>

        <Link to="/profile">
          <RefreshCw size={15} color="#007bff" />
        </Link>
      </h1>

      {/* USER INFO CARD */}
      <div className="border rounded p-4 mb-6 space-y-3">

        {/* NAME */}
        <div>
          <p className="font-semibold">Name</p>
          {edit ? (
            <input
              className="border px-3 py-2 rounded w-full"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          ) : (
            <p>{user.name}</p>
          )}
        </div>

        {/* USN */}
        <div>
          <p className="font-semibold">USN</p>
          <p className="text-gray-600">{user.usn}</p>
        </div>

        {/* EMAIL */}
        <div>
          <p className="font-semibold">Email</p>
          <p className="text-gray-600">{user.email}</p>
        </div>

        {/* BRANCH */}
        <div>
          <p className="font-semibold">Branch</p>
          {edit ? (
            <select
              className="border px-3 py-2 rounded w-full"
              value={form.branch}
              onChange={(e) =>
                setForm({ ...form, branch: e.target.value })
              }
            >
              <option value="CSE">CSE</option>
              <option value="ISE">ISE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="ME">ME</option>
            </select>
          ) : (
            <p>{user.branch}</p>
          )}
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-3 pt-2">
          {edit ? (
            <>
              <button
                onClick={handleSave}
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 transition cursor-pointer"
              >
                {loading ? "Saving..." : "Save"}
              </button>

              <button
                onClick={() => {
                  setEdit(false);
                  setForm({
                    name: user.name,
                    branch: user.branch
                  });
                }}
                className="border px-4 py-2 rounded cursor-pointer"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEdit(true)}
              className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition cursor-pointer"
            >
              <Pencil size={16} /> Edit Profile
            </button>
          )}
        </div>

        {/* RESET PASSWORD */}
        <button
          onClick={() => setShowReset(true)}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500 transition cursor-pointer"
        >
          Reset Password
        </button>
      </div>

      {/* OTHER ACTIONS */}
      <div className="space-y-3">
        <button
          onClick={() => navigate("/history/sgpa")}
          className="w-full bg-gray-100 px-4 py-2 rounded border hover:border-black transition cursor-pointer"
        >
          View SGPA History
        </button>

        <button
          onClick={() => navigate("/history/cgpa")}
          className="w-full bg-gray-100 px-4 py-2 rounded border hover:border-black transition cursor-pointer"
        >
          View CGPA History
        </button>

        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="w-full bg-red-100 text-red-700 px-4 py-2 rounded hover:bg-red-600 hover:text-white transition"
        >
          Logout
        </button>
      </div>

      {/* RESET MODAL */}
      {showReset && (
        <ResetPasswordModal
          presetEmail={user.email}
          onClose={() => setShowReset(false)}
          onSuccess={() => {
            setShowReset(false);
            toast.success("Password updated successfully 🎉");
          }}
        />
      )}
    </div>
  );
}
