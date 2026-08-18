import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const VerifyOTP = () => {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("VerifyEmail");

  const [otps, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(60);

  const inputRefs = useRef([]);

  // Resend timer
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // OTP input
  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otps];
    newOtp[index] = value.slice(-1);

    setOtp(newOtp);

    // Next input
    if (value && index < otps.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otps[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Paste OTP

  // Verify OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    const otp = otps.join("");

    if (otp.length !== 6) {
      return;
    }

    try {
      setLoading(true);

      // Backend API yahan call karna hai
      // await axios.post("/api/verify-email", {
      //   otp: otpValue,
      // });
      const res = await axios.post("http://localhost:3000/api/verify-Email", {
        email,
        otp,
      });

      // Successful verification
      alert(res.data.message);
      navigate("/login");
    } catch (error) {
      alert(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (timer > 0 || resending) return;

    try {
      setResending(true);

      setTimer(60);
    } catch (error) {
    } finally {
      setResending(false);
    }
  };

  const otpComplete = otps.every((digit) => digit !== "");

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Back */}
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-2 text-sm text-slate-500 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          {/* Card */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-8 shadow-2xl">
            {/* Icon */}
            <div className="mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                <Mail size={30} />
              </div>
            </div>

            {/* Heading */}
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight">
                Verify your email
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                We've sent a 6-digit verification code to
              </p>

              <p className="mt-1 font-medium text-white">your@email.com</p>
            </div>

            {/* OTP Form */}
            <form onSubmit={handleSubmit} className="mt-8">
              {/* OTP Inputs */}
              <div className="flex justify-center gap-2 sm:gap-3">
                {otps.map((digit, index) => (
                  <input
                    key={index}
                    ref={(element) => {
                      inputRefs.current[index] = element;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="h-12 w-11 rounded-xl border border-white/10 bg-slate-950 text-center text-lg font-semibold text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 sm:h-14 sm:w-12"
                  />
                ))}
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={!otpComplete || loading}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={18} />
                    Verify Email
                  </>
                )}
              </button>
            </form>

            {/* Resend */}
            <div className="mt-7 text-center">
              <p className="text-sm text-slate-500">Didn't receive the code?</p>

              <button
                onClick={handleResend}
                disabled={timer > 0 || resending}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-blue-500 transition hover:text-blue-400 disabled:cursor-not-allowed disabled:text-slate-600"
              >
                {resending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <RefreshCw size={16} />
                    {timer > 0 ? `Resend code in ${timer}s` : "Resend code"}
                  </>
                )}
              </button>
            </div>

            {/* Security Info */}
            <div className="mt-7 flex gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-green-500"
              />

              <p className="text-xs leading-5 text-slate-500">
                For your security, this verification code will expire after a
                short period of time.
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-slate-600">
            Didn't enter the correct email?{" "}
            <button
              onClick={() => navigate(-1)}
              className="text-slate-400 hover:text-white"
            >
              Go back
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

export default VerifyOTP;
