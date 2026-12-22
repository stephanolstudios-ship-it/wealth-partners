"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator } from "lucide-react";

const plans = [
  {
    id: "regular-3",
    name: "Regular 3-Month",
    category: "Regular",
    duration: 3,
    min: 1000,
    max: 50000,
    rate: 0.06,
    description: "Entry-level plan for shorter-term demonstration capital.",
  },
  {
    id: "gold-6",
    name: "Gold 6-Month",
    category: "Gold",
    duration: 6,
    min: 5000,
    max: 200000,
    rate: 0.12,
    description: "Mid-tier plan with longer duration and higher illustrative assumptions.",
  },
  {
    id: "premium-12",
    name: "Premium 12-Month",
    category: "Premium",
    duration: 12,
    min: 25000,
    max: null,
    rate: 0.18,
    description: "Longer-horizon demonstration plan for larger simulated allocations.",
  },
];

export default function PlansPage() {
  const [selected, setSelected] = useState(plans[0]);
  const [capital, setCapital] = useState(5000);

  const projected = capital * (1 + selected.rate * (selected.duration / 12));

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold">Wealth Partners</Link>
          <Link href="/" className="text-sm flex items-center gap-1 hover:text-neutral-600"><ArrowLeft className="w-4 h-4" /> Back</Link>
        </div>
      </nav>

      <main className="pt-28 pb-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold tracking-tight mb-4">Investment Plans</h1>
          <p className="text-neutral-600 max-w-2xl mx-auto">All plans and returns are illustrative demonstration data only. Not guaranteed. Not an offer to invest.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setSelected(plan)}
              className={`text-left p-6 rounded-2xl border transition-all ${
                selected.id === plan.id ? "border-black shadow-sm" : "border-neutral-200 hover:border-neutral-400"
              }`}
            >
              <div className="text-xs font-medium text-accent mb-2">{plan.category}</div>
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-sm text-neutral-600 mb-4">{plan.description}</p>
              <div className="text-sm">
                <div>Min: ${plan.min.toLocaleString()}</div>
                <div>Duration: {plan.duration} months</div>
                <div>Illustrative rate: {(plan.rate * 100).toFixed(0)}% p.a.</div>
              </div>
            </button>
          ))}
        </div>

        {/* Live Calculator */}
        <div className="bg-neutral-50 rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="w-5 h-5" />
            <h2 className="text-2xl font-semibold">Illustrative Calculator</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="text-sm font-medium">Capital amount (USD)</label>
              <input
                type="number"
                value={capital}
                onChange={(e) => setCapital(Number(e.target.value))}
                className="w-full mt-2 px-4 py-3 border border-neutral-200 rounded-xl text-lg focus:outline-none focus:border-black"
                min={selected.min}
              />
              <p className="text-xs text-neutral-500 mt-2">Selected plan: {selected.name}</p>
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-sm text-neutral-500">Illustrative projected value after {selected.duration} months</div>
              <div className="text-4xl font-semibold mt-2">${projected.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
              <p className="text-xs text-neutral-500 mt-3">This is a hypothetical calculation based on the selected illustrative rate. Actual results would vary. Not a guarantee.</p>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/register" className="btn-accent inline-block">
              Apply for this plan (demo)
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
