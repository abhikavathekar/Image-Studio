// src/pages/Signup.jsx
import { useState } from "react";
import { signup } from "../api/authApi";

export default function Signup({ onSignedUp, onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const data = await signup({ email, password }); // call API helper
      onSignedUp(data.user);                          // or onSignedUp(data)
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-900/40 px-8 py-10">
        <h1 className="text-xl font-semibold text-slate-900 text-center">
          Create your account
        </h1>
        <p className="text-sm text-slate-500 text-center mt-1 mb-6">
          Welcome! Please fill in the details to get started.
        </p>

        {/* Social row (dummy buttons for now) */}
        <div className="flex gap-3 mb-4">
          <button className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50">
            Facebook
          </button>
          <button className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50">
            GitHub
          </button>
          <button className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50">
            Google
          </button>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs uppercase tracking-wide text-slate-400">
            or
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        {error && (
          <div className="mb-3 text-xs text-red-500 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
              placeholder="Enter your email address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-black transition"
          >
            Continue
          </button>
        </form>

        <p className="mt-5 text-xs text-center text-slate-500">
          Already have an account?{" "}
          <button
            type="button"
            className="font-medium text-slate-900 hover:underline"
            onClick={onSwitchToLogin}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
