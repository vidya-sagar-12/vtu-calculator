import { useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      toast.loading("Logging in...", { id: "login" });
  
      const res = await api.post("/auth/login", {
        identifier,
        password,
      });
  
      // ✅ SUCCESS TOAST
      toast.success("Logged in successfully 🎉", { id: "login" });
  
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed", {
        id: "login",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
  <div
    className="w-full max-w-md
               bg-white/80 backdrop-blur
               p-6 sm:p-8
               border border-gray-200
               rounded-2xl shadow-lg"
  >
    <h2 className="text-2xl font-bold text-center mb-6">
      Login
    </h2>

    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Email or USN"
        className="w-full border border-gray-300
                   px-4 py-3 rounded-lg
                   focus:outline-none focus:ring-2
                   focus:ring-blue-500"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border border-gray-300
                   px-4 py-3 rounded-lg
                   focus:outline-none focus:ring-2
                   focus:ring-blue-500"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white
                   py-3 rounded-lg
                   font-medium
                   hover:bg-blue-700
                   active:scale-[0.98]
                   transition"
      >
        Login
      </button>

      <p className="text-center text-sm sm:text-base mt-4">
        Don’t have an account?{" "}
        <Link
          to="/register"
          className="text-blue-600 font-medium hover:underline"
        >
          Register
        </Link>
      </p>
    </form>
  </div>
</div>

  );
}
