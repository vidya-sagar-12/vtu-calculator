import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api/api";

export default function ResetPasswordModal({ onClose, onSuccess, presetEmail = null, }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState(presetEmail || "");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const sendOTP = async () => {
    try {
      toast.loading("Sending OTP...", { id: "reset" });
      await api.post("/auth/reset-password-otp", { email });
      toast.success("OTP sent to email", { id: "reset" });
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.message, { id: "reset" });
    }
  };

  const resetPassword = async () => {
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      toast.loading("Updating password...", { id: "reset" });

      await api.post("/auth/reset-password", {
        email,
        otp,
        newPassword: password,
      });

      toast.dismiss("reset"); // ✅ VERY IMPORTANT
      onSuccess();            // parent handles success toast
    } catch (err) {
      toast.dismiss("reset"); // ✅ ALSO HERE
      toast.error(
        err.response?.data?.message || "Password update failed"
      );
    }
  };


  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-80">
        <h3 className="text-lg font-semibold mb-4">
          Reset Password
        </h3>

        {step === 1 && (
          <>
            <input
              placeholder="Enter email"
              className={`w-full border px-3 py-2 mb-4 ${presetEmail
                ? "bg-gray-100 cursor-not-allowed"
                : ""
                }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!!presetEmail}
            />

            <button
              onClick={sendOTP}
              className="w-full bg-blue-600 text-white py-2 rounded"
            >
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              placeholder="OTP"
              className="w-full border px-3 py-2 mb-3"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <input
              type="password"
              placeholder="New password"
              className="w-full border px-3 py-2 mb-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full border px-3 py-2 mb-4"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button
              onClick={resetPassword}
              className="w-full bg-green-600 text-white py-2 rounded"
            >
              Update Password
            </button>
          </>
        )}

        <button
          onClick={onClose}
          className="block mx-auto text-md align-center text-red-500 mt-3 cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
