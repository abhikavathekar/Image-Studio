import { useState } from "react";
import { login } from "../api/authApi";

export default function Login({ onLoggedIn, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await login({ email, password });
      onLoggedIn(data.user); // or data
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-900/40 px-8 py-10">
        <h1 className="text-xl font-semibold text-slate-900 text-center">
          Login
        </h1>
        <p className="text-sm text-slate-500 text-center mt-1 mb-6">
          Welcome back to Image Studio.
        </p>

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
            Login
          </button>
        </form>

        <p className="mt-5 text-xs text-center text-slate-500">
          Need an account?{" "}
          <button
            type="button"
            className="font-medium text-slate-900 hover:underline"
            onClick={onSwitchToSignup}
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}
