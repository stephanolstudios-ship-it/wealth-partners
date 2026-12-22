"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    alert("Registration simulation — full auth integration in progress. Redirecting to dashboard.");
    // In full implementation: call API, create user with hashed password, redirect
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-6 py-12">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-sm border border-black/5">
        <div className="text-center mb-8">
          <Link href="/" className="text-xl font-semibold">Wealth Partners</Link>
          <h1 className="text-2xl font-semibold mt-6">Create account</h1>
          <p className="text-sm text-neutral-500 mt-1">Demo registration only — no real investment data collected</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium">First name</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-black" required />
            </div>
            <div>
              <label className="text-sm font-medium">Last name</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-black" required />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-black" required />
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-black" required />
          </div>
          <div>
            <label className="text-sm font-medium">Confirm password</label>
            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-black" required />
          </div>
          <button type="submit" className="w-full btn-primary mt-2">
            Create demo account
          </button>
        </form>

        <p className="text-center text-sm text-neutral-500 mt-6">
          Already have an account? <Link href="/login" className="text-black font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
