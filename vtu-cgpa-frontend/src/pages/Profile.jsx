import { HomeIcon, RefreshCw } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import ResetPasswordModal from "../components/ResetPasswordModal";
import toast from "react-hot-toast";

export default function Profile() {
  const [showReset, setShowReset] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/" reloadDocument>
          <HomeIcon size={18} color="#007bff" />
        </Link>

        <span>Profile</span>

        <Link to="/profile" reloadDocument>
          <RefreshCw size={15} color="#007bff" />
        </Link>
      </h1>

      {/* User Info */}
      <div className="border rounded p-4 mb-6 space-y-2">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>USN:</strong> {user.usn}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Branch:</strong> {user.branch}</p>
        <button
          onClick={() => setShowReset(true)}
          className="bg-red-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-red-500
                   active:scale-[0.98]
                   transition"
        >
          Reset Password
        </button>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={() => navigate("/history/sgpa")}
          className="w-full bg-gray-100 px-4 py-2 rounded cursor-pointer border border-transparent hover:border-black transition"
        >
          View SGPA History
        </button>

        <button
          onClick={() => navigate("/history/cgpa")}
          className="w-full bg-gray-100 px-4 py-2 rounded cursor-pointer border border-transparent hover:border-black transition"
        >
          View CGPA History
        </button>

        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="w-full bg-red-100 text-red-700 px-4 py-2 cursor-pointer rounded hover:bg-[#DC143C] hover:text-[#000] transition"
        >
          Logout
        </button>
        {showReset && (
          <ResetPasswordModal
            presetEmail={user.email}
            onClose={() => setShowReset(false)}
            onSuccess={() => {
              setShowReset(false);

              // ✅ SUCCESS TOAST MUST BE HERE
              toast.success("Password updated successfully 🎉");
            }}
          />
        )}
      </div>
    </div>
  );
}
