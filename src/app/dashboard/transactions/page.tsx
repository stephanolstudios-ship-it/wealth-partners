"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

const mockTx = [
  { id: "TX-1042", type: "Deposit", amount: 5000, status: "Approved", date: "2026-12-20", desc: "Bank transfer simulation" },
  { id: "TX-1038", type: "Investment", amount: 8000, status: "Active", date: "2026-12-18", desc: "Gold 6-Month plan" },
  { id: "TX-1021", type: "Simulated Earnings", amount: 180, status: "Completed", date: "2026-12-15", desc: "Monthly illustrative credit" },
  { id: "TX-1015", type: "Top-up", amount: 2000, status: "Pending", date: "2026-12-10", desc: "Additional contribution" },
];

export default function TransactionsPage() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? mockTx : mockTx.filter((t) => t.type === filter);

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar isDashboard />
      <main className="pt-24 pb-16 px-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Transaction History</h1>

        <div className="flex gap-2 mb-6 flex-wrap">
          {["All", "Deposit", "Investment", "Top-up", "Simulated Earnings"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm ${filter === f ? "bg-black text-white" : "bg-white border"}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-black/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 border-b">
              <tr>
                <th className="text-left p-4">ID</th>
                <th className="text-left p-4">Type</th>
                <th className="text-left p-4">Amount</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className="border-b last:border-0">
                  <td className="p-4 font-mono text-xs">{tx.id}</td>
                  <td className="p-4">{tx.type}</td>
                  <td className="p-4">${tx.amount.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${tx.status === "Approved" || tx.status === "Completed" || tx.status === "Active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="p-4 text-neutral-500">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
