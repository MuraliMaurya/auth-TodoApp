import { useState } from "react";
import { Eye, EyeOff, ListTodo, LockKeyhole, Mail ,Loader2, LogIn} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getData } from "../context/UserContext";
import toast, { Toaster } from "react-hot-toast";
const Login = () => {
  const { user, setUser } = getData();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading,setLoading]=useState(false)

  const handelSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const res = await axios.post(
        "http://localhost:3000/api/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );

      toast(res.data.message);
      localStorage.setItem('token',res.data.accessToken)
      setUser(res.data.user);
      navigate("/");
    } catch (error) {
      toast(error.response.data.message);
    }finally{
      setLoading(false)
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Main */}
      <main className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <a href="/" className="flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
                <ListTodo size={24} />
              </div>

              <span className="text-2xl font-bold">
                Todo<span className="text-blue-500">App</span>
              </span>
            </a>
          </div>

          {/* Login Card */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-8 shadow-2xl">
            {/* Heading */}
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold tracking-tight">
                Welcome back
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                Sign in to continue managing your tasks.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={(e) => handelSubmit(e)}>
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-slate-300"
                  >
                    Password
                  </label>

                  <a
                    href="/forgot-password"
                    className="text-sm text-blue-500 transition hover:text-blue-400"
                  >
                    Forgot password?
                  </a>
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-white/10 bg-slate-950 py-3 pl-10 pr-12 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Remember */}
              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-700 bg-slate-950 accent-blue-600"
                />

                <label htmlFor="remember" className="text-sm text-slate-400">
                  Remember me
                </label>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl items-center justify-center gap-3 flex bg-blue-600 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 active:scale-[0.99]"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Login...
                  </>
                ) : (
                  <>
                    <LogIn size={18} />
                    Login
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />

              <span className="text-xs text-slate-600">OR</span>

              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Register */}
            <p className="text-center text-sm text-slate-400">
              Don't have an account?{" "}
              <a
                href="/register"
                className="font-medium text-blue-500 transition hover:text-blue-400"
              >
                Create account
              </a>
            </p>
            <div>
              <a href="/">
                <button className="bg-green-800 w-full mx-auto text-2xl font-medium rounded-b-2xl mt-3 cursor-pointer ">
                  Back
                </button>
              </a>
            </div>
          </div>

          {/* Bottom text */}
          <p className="mt-6 text-center text-xs text-slate-600">
            By continuing, you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
