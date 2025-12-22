import { useState, useEffect } from "react";
import api from "../api/api";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    usn: "",
    email: "",
    password: "",
    branch: "",
  });

  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);

  const { login } = useAuth();
  const navigate = useNavigate();

  // 🔐 Strong password check
  const isStrongPassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ⏱ OTP timer
  useEffect(() => {
    if (!showOTP) return;

    setTimer(60);
    const interval = setInterval(() => {
      setTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [showOTP]);

  // 📝 REGISTER → SEND OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!isStrongPassword(form.password)) {
      toast.error(
        "Password must be at least 8 characters with uppercase, lowercase, number & special character"
      );
      setLoading(false);
      return;
    }

    try {
      toast.loading("Sending OTP...", { id: "register" });

      const res = await api.post("/auth/request-otp", form);

      toast.success("OTP sent to your email", { id: "register" });

      setUserId(res.data.userId);
      setShowOTP(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed", {
        id: "register",
      });
    } finally {
      setLoading(false);
    }
  };

  // 🔐 VERIFY OTP → AUTO LOGIN
  const verifyOTP = async () => {
    if (!otp) {
      toast.error("Please enter OTP");
      return;
    }

    try {
      toast.loading("Verifying OTP...", { id: "otp" });

      const res = await api.post("/auth/verify-email-otp", {
        email: form.email,
        otp,
      });

      toast.success(
        res.data.user.role === "admin"
          ? "Welcome Admin 👋"
          : "Registered & logged in successfully 🎉",
        { id: "otp" }
      );

      login(res.data.user, res.data.token);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP", {
        id: "otp",
      });
    }
  };

  // 🔁 RESEND OTP
  const resendOTP = async () => {
    try {
      toast.loading("Resending OTP...", { id: "resend" });

      api.post("/auth/resend-email-otp", {
        email: form.email
      });
      toast.success("OTP resent successfully", { id: "resend" });
      setTimer(60);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resend OTP", {
        id: "resend",
      });
    }
  };

  return (
    <>
      <div className="max-w-md mx-auto mt-20 p-6 border rounded">
        <h2 className="text-xl font-bold mb-4">Create an account</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {["name", "usn", "email", "password", "branch"].map((field) => (
            <input
              key={field}
              name={field}
              type={field === "password" ? "password" : "text"}
              placeholder={field.toUpperCase()}
              className="w-full border px-3 py-2 rounded"
              value={form[field]}
              onChange={handleChange}
              required
              disabled={loading}
            />
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            {loading ? "Sending OTP..." : "Register"}
          </button>

          <p className="text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>
        </form>
      </div>

      {/* 🔐 OTP MODAL */}
      {showOTP && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h3 className="text-lg font-semibold mb-3">
              Verify your email
            </h3>

            <p className="text-sm text-gray-600 mb-3">
              Enter the OTP sent to your email
            </p>

            <input
              type="text"
              placeholder="6-digit OTP"
              className="w-full border px-3 py-2 rounded mb-4"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              disabled={timer > 0}
              onClick={resendOTP}
              className="text-sm text-blue-600 mb-3 disabled:text-gray-400"
            >
              {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
            </button>

            <button
              onClick={verifyOTP}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Verify & Continue
            </button>
          </div>
        </div>
      )}
    </>
  );
}
