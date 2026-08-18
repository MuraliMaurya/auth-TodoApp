import React from "react";
import {
  CheckCircle2,
  Circle,
  ListTodo,
  ArrowRight,
  ShieldCheck,
  Zap,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { getData } from "../context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { user, setUser, total, setTotal } = getData();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/logout",
        {},
        {
          withCredentials: true,
        },
      );
      localStorage.removeItem("token");
      setUser(null);
      setTotal(null);
      navigate("/login");
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ================= NAVBAR ================= */}
      <nav className="border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
              <ListTodo size={23} />
            </div>

            <span className="text-xl font-bold tracking-tight">
              Todo<span className="text-blue-500">App</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="/"
              className="text-sm font-medium text-white transition hover:text-blue-400"
            >
              Home
            </a>

            <a
              href="#features"
              className="text-sm font-medium text-slate-400 transition hover:text-white"
            >
              Features
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-slate-400 transition hover:text-white"
            >
              About
            </a>
          </div>

          {/* Desktop Buttons */}
          {user ? (
            <>
              <div className="hidden items-center gap-3 md:flex">
                <button
                  onClick={handleLogout}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/50 cursor-pointer hover:text-white"
                >
                  Logout
                </button>
                <a href="/AddTask">
                  <button className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-blue-600 cursor-pointer hover:text-white bg-blue-700">
                    Add Task !
                  </button>
                </a>
              </div>
            </>
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <a
                href="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Login
              </a>

              <a
                href="/register"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-blue-500"
              >
                Get Started
              </a>
            </div>
          )}

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 md:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-white/10 px-6 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              <a
                href="/"
                className="text-sm font-medium text-white"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </a>

              <a
                href="#features"
                className="text-sm font-medium text-slate-400"
                onClick={() => setMenuOpen(false)}
              >
                Features
              </a>

              <a
                href="#about"
                className="text-sm font-medium text-slate-400"
                onClick={() => setMenuOpen(false)}
              >
                About
              </a>
              {/* Mobil view */}
              {user ? (
                <>
                  <div className="mt-2 flex gap-3 border-t border-white/10 pt-4">
                    <button
                      onClick={handleLogout}
                      className="flex-1 rounded-lg border border-white/10 px-4 py-2.5 text-center text-sm"
                    >
                      Logout
                    </button>

                    <a href="/AddTask">
                      <button className="flex-1 rounded-lg border border-white/10 px-4 py-2.5 text-center text-sm bg-blue-500">
                        Add Task
                      </button>
                    </a>
                  </div>
                </>
              ) : (
                <div className="mt-2 flex gap-3 border-t border-white/10 pt-4">
                  <a
                    href="/login"
                    className="flex-1 rounded-lg border border-white/10 px-4 py-2.5 text-center text-sm"
                  >
                    Login
                  </a>

                  <a
                    href="/register"
                    className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold"
                  >
                    Register
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* ================= HERO ================= */}
      <main>
        <section className="relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute left-1/2 top-0 -z-10 h-125 w-175 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

          <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 md:grid-cols-2 md:py-28">
            {/* Hero Content */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                <Zap size={16} />
                Simple. Fast. Productive.
              </div>

              <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
                Organize your tasks.
                <span className="block text-blue-500">Get things done.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                TodoApp helps you manage your daily tasks, stay organized, and
                focus on what actually matters.
              </p>

              {user ? (
                <></>
              ) : (
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="/register"
                    className="group flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold transition hover:bg-blue-500"
                  >
                    Start Managing Tasks
                    <ArrowRight
                      size={19}
                      className="transition group-hover:translate-x-1"
                    />
                  </a>

                  <a
                    href="/login"
                    className="rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-center font-semibold transition hover:bg-white/10"
                  >
                    Login
                  </a>
                </div>
              )}

              <div className="mt-8 flex items-center gap-6 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  Easy to use
                </span>

                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-blue-500" />
                  Secure
                </span>
              </div>
            </div>

            {/* Todo Preview */}
            <div className="relative">
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl shadow-blue-950/40">
                {/* Card Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Today's Tasks</p>

                    <h2 className="mt-1 text-2xl font-bold">My Todo List</h2>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <LayoutDashboard size={20} />
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-6">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-400">Daily progress</span>

                    <span className="font-medium text-blue-400">
                      {" "}
                      {user ? <>{total}% </> : <>52 %</>}{" "}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{
                        width: user ? `${total}%` : "250px",
                      }}
                    />
                  </div>
                </div>

                {/* Todo Items */}
                <div className="space-y-3">
                  {/* Completed */}
                  <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <CheckCircle2
                      size={21}
                      className="shrink-0 text-green-500"
                    />

                    <span className="text-sm text-slate-500 line-through">
                      Complete authentication
                    </span>
                  </div>

                  {/* Active */}
                  <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                    <Circle size={21} className="shrink-0 text-blue-500" />

                    <span className="text-sm font-medium text-slate-200">
                      Build Todo dashboard
                    </span>
                  </div>

                  {/* Active */}
                  <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <Circle size={21} className="shrink-0 text-slate-600" />

                    <span className="text-sm text-slate-300">
                      Add new tasks
                    </span>
                  </div>

                  {/* Completed */}
                  <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <CheckCircle2
                      size={21}
                      className="shrink-0 text-green-500"
                    />

                    <span className="text-sm text-slate-500 line-through">
                      Setup project
                    </span>
                  </div>
                </div>

                {/* Add Task */}
                <a href={user ? "/AddTask" : "/login"}>
                  <button className="mt-5 w-full rounded-xl border border-dashed border-slate-700 px-4 py-3 text-sm text-slate-500 transition hover:border-blue-500 hover:text-blue-400">
                    + Add a new task
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section
          id="features"
          className="border-t border-white/10 bg-slate-900/50"
        >
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
                Features
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Everything you need to stay organized
              </h2>

              <p className="mt-4 text-slate-400">
                A simple task management experience without unnecessary
                complexity.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {/* Feature 1 */}
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-blue-500/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                  <ListTodo size={24} />
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  Easy Task Management
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  Create, update and delete your tasks from one clean dashboard.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-blue-500/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-500">
                  <Zap size={24} />
                </div>

                <h3 className="mt-6 text-xl font-semibold">Stay Productive</h3>

                <p className="mt-3 leading-7 text-slate-400">
                  Track your progress and focus on completing the tasks that
                  matter most.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-blue-500/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                  <ShieldCheck size={24} />
                </div>

                <h3 className="mt-6 text-xl font-semibold">Secure Account</h3>

                <p className="mt-3 leading-7 text-slate-400">
                  Keep your personal tasks protected with secure user
                  authentication.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section id="about" className="px-6 py-20">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-blue-500/20 bg-blue-600 px-8 py-14 text-center shadow-2xl shadow-blue-950/30">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to get organized?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-blue-100">
              Start managing your tasks today and turn your plans into completed
              work.
            </p>

            <a
              href={user ? "/AddTask" : "/register"}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-600 transition hover:bg-slate-100"
            >
              {user ? "Add Todo" : "  Create Free Account"}
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <ListTodo size={17} />
            </div>

            <span className="font-semibold">
              Todo<span className="text-blue-500">App</span>
            </span>
          </div>

          <p className="text-sm text-slate-500">
            © 2026 TodoApp. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm text-slate-500">
            <a href="#" className="hover:text-white">
              Privacy
            </a>

            <a href="#" className="hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
