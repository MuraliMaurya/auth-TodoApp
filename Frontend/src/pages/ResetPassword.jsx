import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Loader2, Check, X, PinIcon, KeyRound } from "lucide-react";
import axios from "axios";

const ResetPassword = () => {
  const navigate = useNavigate();
  const resetToken = sessionStorage.getItem("resetToken");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const passwordsMatch =
    newPassword.length > 0 && newPassword === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!passwordsMatch) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/api/resetPassword", {
        resetToken,
        newPassword,
        confirmPassword,
      });

      alert(res.data.message);
      navigate("/login");
    } catch (error) {
      alert(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
            <LockKeyhole size={28} className="text-blue-400" />
          </div>
        </div>

        {/* Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-2xl">
          {/* Heading */}
          <div className="text-center mb-7">
            <h1 className="text-2xl font-bold text-white">
              Create New Password
            </h1>

            <p className="text-slate-400 text-sm mt-2 leading-6">
              Create a strong new password for your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                New Password
              </label>

              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full h-12 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder:text-slate-600 pl-4 pr-12 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition"
                >
                  {showNewPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className={`w-full h-12 rounded-xl bg-slate-950 text-white placeholder:text-slate-600 pl-4 pr-12 outline-none transition border ${
                    confirmPassword.length > 0
                      ? passwordsMatch
                        ? "border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        : "border-red-500 focus:ring-2 focus:ring-red-500/20"
                      : "border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  }`}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {/* Match message */}
              {confirmPassword.length > 0 && (
                <div
                  className={`flex items-center gap-1.5 mt-2 text-xs ${
                    passwordsMatch ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {passwordsMatch ? (
                    <>
                      <Check size={14} />
                      Passwords match
                    </>
                  ) : (
                    <>
                      <X size={14} />
                      Passwords do not match
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Password Requirements */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
              <p className="text-xs font-medium text-slate-300 mb-3">
                Password must contain:
              </p>
            </div>

            {/* Update Button */}
            <button
              type="submit"
              disabled={loading || !passwordsMatch}
              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Updating Password...
                </>
              ) : (
                <>
                  <KeyRound  size={20} />
                  Update Password
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          Make sure you remember your new password.
        </p>
      </div>
    </div>
  );
};

const Requirement = ({ valid, text }) => {
  return (
    <div
      className={`flex items-center gap-2 text-xs ${
        valid ? "text-emerald-400" : "text-slate-500"
      }`}
    >
      <div
        className={`h-4 w-4 rounded-full flex items-center justify-center ${
          valid ? "bg-emerald-500/20" : "bg-slate-800"
        }`}
      >
        {valid && <Check size={11} />}
      </div>

      {text}
    </div>
  );
};

export default ResetPassword;
