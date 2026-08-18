import React from "react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, KeyRound, Loader2, RefreshCw } from "lucide-react";
import axios from "axios";

export const Forgototp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = sessionStorage.getItem("ResetEmail");

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");

    if (value.length <= 6) {
      setOtp(value);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/verify-forgot-password",
        {
          email,
          otp,
        },
      );

      alert(res.data.message);
      sessionStorage.setItem("resetToken", res.data.resetToken);

      navigate("/Reset-password");
    } catch (error) {
      alert(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);

    try {
      // Resend OTP API yahan lagegi
    } catch (error) {
      alert(error.response.data.message);
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
            <KeyRound size={28} className="text-blue-400" />
          </div>
        </div>

        {/* Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-2xl">
          {/* Heading */}
          <div className="text-center mb-7">
            <h1 className="text-2xl font-bold text-white">Verify OTP</h1>

            <p className="text-slate-400 text-sm mt-2 leading-6">
              We've sent a 6-digit verification code to
            </p>

            <p className="text-blue-400 text-sm font-medium mt-1 break-all">
              {email || "your email address"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleVerify}>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Enter Verification Code
            </label>

            {/* OTP */}
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={otp}
              onChange={handleOtpChange}
              placeholder="000000"
              maxLength={6}
              className="w-full h-14 rounded-xl bg-slate-950 border  text-white text-center text-2xl  font-semibold placeholder:tracking-[0.6em] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />

            {/* Verify Button */}
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full h-12 mt-5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify OTP"
              )}
            </button>
          </form>

          {/* Resend */}
          <div className="text-center mt-6">
            <p className="text-sm text-slate-500 mb-2">
              Didn't receive the code?
            </p>

            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 disabled:text-slate-600 transition"
            >
              <RefreshCw
                size={15}
                className={resending ? "animate-spin" : ""}
              />

              {resending ? "Sending..." : "Resend OTP"}
            </button>
          </div>

          {/* Change Email */}
          <div className="mt-5 pt-5 border-t border-slate-800 text-center">
            <Link
              to="/forgot-password"
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
            >
              <ArrowLeft size={16} />
              Change Email
            </Link>
          </div>
        </div>

        {/* Security text */}
        <p className="text-center text-xs text-slate-600 mt-6">
          Never share your verification code with anyone.
        </p>
      </div>
    </div>
  );
};
