"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Authentication logic will be implemented with NextAuth
    alert("Login simulation — authentication wiring in next stage");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-6">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-sm border border-black/5">
        <div className="text-center mb-8">
          <Link href="/" className="text-xl font-semibold">Wealth Partners</Link>
          <h1 className="text-2xl font-semibold mt-6">Sign in</h1>
          <p className="text-sm text-neutral-500 mt-1">Access your demonstration dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-black"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-black"
              required
            />
          </div>
          <button type="submit" className="w-full btn-primary mt-2">
            Continue
          </button>
        </form>

        <p className="text-center text-sm text-neutral-500 mt-6">
          No account? <Link href="/register" className="text-black font-medium">Create one</Link>
        </p>
      </div>
    </div>
  );
}
