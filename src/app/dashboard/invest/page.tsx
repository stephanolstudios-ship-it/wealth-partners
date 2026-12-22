"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

const plans = [
  { id: "reg3", name: "Regular 3-Month", min: 1000, rate: 0.06, duration: 3 },
  { id: "gold6", name: "Gold 6-Month", min: 5000, rate: 0.12, duration: 6 },
  { id: "prem12", name: "Premium 12-Month", min: 25000, rate: 0.18, duration: 12 },
];

export default function InvestPage() {
  const [selected, setSelected] = useState(plans[1]);
  const [amount, setAmount] = useState(10000);
  const [submitted, setSubmitted] = useState(false);

  const projected = amount * (1 + selected.rate * (selected.duration / 12));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar isDashboard />
      <main className="pt-24 pb-16 px-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold mb-2">New Investment</h1>
        <p className="text-neutral-500 mb-8">Submit a simulated investment request. Admin approval required.</p>

        {submitted ? (
          <div className="bg-white p-8 rounded-2xl border text-center">
            <h2 className="text-xl font-semibold mb-2">Request Submitted</h2>
            <p className="text-neutral-600">Your demonstration investment request for ${amount.toLocaleString()} in {selected.name} has been recorded as pending.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-black/5 space-y-6">
            <div>
              <label className="text-sm font-medium">Select Plan</label>
              <div className="grid gap-3 mt-2">
                {plans.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className={`text-left p-4 rounded-xl border ${selected.id === p.id ? "border-black" : "border-neutral-200"}`}
                  >
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-neutral-500">Min ${p.min.toLocaleString()} · {(p.rate * 100).toFixed(0)}% illustrative p.a.</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Capital (USD)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                min={selected.min}
                className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl text-lg"
                required
              />
            </div>

            <div className="p-4 bg-neutral-50 rounded-xl">
              <div className="text-sm text-neutral-500">Illustrative projected value</div>
              <div className="text-2xl font-semibold">${projected.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
              <p className="text-xs text-neutral-500 mt-1">Hypothetical only. Not guaranteed.</p>
            </div>

            <button type="submit" className="w-full btn-primary">
              Submit Investment Request
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
