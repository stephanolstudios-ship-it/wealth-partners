"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function WithdrawPage() {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Bank Transfer");
  const [submitted, setSubmitted] = useState(false);
  const available = 680; // simulated available earnings

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar isDashboard />
      <main className="pt-24 pb-16 px-6 max-w-xl mx-auto">
        <h1 className="text-3xl font-semibold mb-2">Withdrawal</h1>
        <p className="text-neutral-500 mb-6">Simulated withdrawal request. Available demonstration balance: ${available}</p>

        {submitted ? (
          <div className="bg-white p-8 rounded-2xl border text-center">
            <h2 className="text-xl font-semibold mb-2">Request Submitted</h2>
            <p>Your simulated withdrawal of ${amount} via {method} is now pending admin review.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border space-y-5">
            <div>
              <label className="text-sm font-medium">Amount (USD)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                max={available}
                className="w-full mt-1 px-4 py-3 border rounded-xl"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Method</label>
              <select value={method} onChange={(e) => setMethod(e.target.value)} className="w-full mt-1 px-4 py-3 border rounded-xl">
                <option>Bank Transfer</option>
                <option>Cryptocurrency</option>
              </select>
            </div>
            <p className="text-xs text-neutral-500">
              You are eligible based on current simulated maturity status. Requests enter pending approval.
            </p>
            <button type="submit" className="w-full btn-primary">Submit Withdrawal Request</button>
          </form>
        )}
      </main>
    </div>
  );
}
