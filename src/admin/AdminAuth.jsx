import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "./api.js";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    try {
      const result = await loginAdmin(email, password);
      sessionStorage.setItem("cosmo-admin-token", result.token);
      navigate("/admin/dashboard");
    } catch (loginError) {
      setError(loginError.message);
    }
  };
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b111d] px-5 text-[#f2f5fa]">
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-orange-400/10 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative w-full max-w-md rounded-2xl border border-slate-700/70 bg-[#111b2b]/95 p-8 shadow-2xl">
        <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange-300 to-orange-500 font-bold text-slate-900">
          CC
        </div>
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
          Cosmo Communication
        </p>
        <h1 className="font-[Space_Grotesk] text-3xl font-bold">
          Production control room
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Sign in to manage books, machine output, ink usage and completed jobs.
        </p>
        <form className="mt-7 space-y-4" onSubmit={submit}>
          <label className="block text-sm font-semibold text-slate-300">
            Admin email
            <input
              className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0d1624] px-3 py-3 text-sm outline-none transition focus:border-orange-400"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@example.com"
              required
              autoFocus
            />
          </label>
          <label className="block text-sm font-semibold text-slate-300">
            Password
            <input
              className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0d1624] px-3 py-3 text-sm outline-none transition focus:border-orange-400"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter admin password"
              required
            />
          </label>
          {error && (
            <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {error}
            </p>
          )}
          <button
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-400 px-4 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-orange-500/10 transition hover:bg-orange-300"
            type="submit"
          >
            Enter dashboard <span>→</span>
          </button>
        </form>
        <p className="mt-5 text-center text-xs text-slate-500">
          Secure backend login · JWT protected
        </p>
      </div>
    </div>
  );
}
