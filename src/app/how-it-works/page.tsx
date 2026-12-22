import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    { title: "Create a demo account", desc: "Register with basic details. No investment information is required at signup." },
    { title: "Review investment plans", desc: "Explore Regular, Gold, and Premium categories with different durations." },
    { title: "Submit an application", desc: "Enter capital, review illustrative projections, and submit a request." },
    { title: "Simulated funding", desc: "Use the payment request system (bank, crypto, or gift card simulation). Admin approval required." },
    { title: "Track your portfolio", desc: "Monitor simulated value, earnings, and maturity status on your dashboard." },
    { title: "Request withdrawal", desc: "When eligible, submit a simulated withdrawal for admin review." },
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold">Wealth Partners</Link>
          <Link href="/" className="text-sm flex items-center gap-1 hover:text-neutral-600"><ArrowLeft className="w-4 h-4" /> Back</Link>
        </div>
      </nav>

      <main className="pt-28 pb-20 px-6 max-w-3xl mx-auto">
        <h1 className="text-4xl font-semibold tracking-tight mb-4">How It Works</h1>
        <p className="text-neutral-600 mb-12">A clear demonstration of the platform workflow. All steps use simulated data.</p>

        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                {i + 1}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-neutral-600 mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
