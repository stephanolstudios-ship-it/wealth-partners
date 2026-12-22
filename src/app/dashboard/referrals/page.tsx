"use client";

import Navbar from "@/components/Navbar";
import { Copy } from "lucide-react";

export default function ReferralsPage() {
  const code = "WP-DEMO-4821";
  const link = `https://wealthpartners.demo/ref/${code}`;

  const copy = () => {
    navigator.clipboard.writeText(link);
    alert("Link copied (demo)");
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar isDashboard />
      <main className="pt-24 pb-16 px-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Referral Program</h1>

        <div className="bg-white p-6 rounded-2xl border mb-6">
          <div className="text-sm text-neutral-500 mb-1">Your referral code</div>
          <div className="text-2xl font-mono font-semibold">{code}</div>
          <div className="flex items-center gap-2 mt-4">
            <input readOnly value={link} className="flex-1 px-4 py-2 border rounded-xl text-sm" />
            <button onClick={copy} className="p-2 border rounded-xl"><Copy className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-5 rounded-2xl border text-center">
            <div className="text-2xl font-semibold">3</div>
            <div className="text-sm text-neutral-500">Referrals</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border text-center">
            <div className="text-2xl font-semibold">$150</div>
            <div className="text-sm text-neutral-500">Demo rewards</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border text-center">
            <div className="text-2xl font-semibold">2</div>
            <div className="text-sm text-neutral-500">Active</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border">
          <h2 className="font-semibold mb-4">Referral History</h2>
          <div className="text-sm space-y-3">
            <div className="flex justify-between"><span>Demo User #2201</span><span className="text-green-600">Active</span></div>
            <div className="flex justify-between"><span>Demo User #2187</span><span className="text-green-600">Active</span></div>
            <div className="flex justify-between"><span>Demo User #2154</span><span>Pending</span></div>
          </div>
        </div>
      </main>
    </div>
  );
}
