"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

const mockInvestments = [
  { id: 1, name: "Gold 6-Month", capital: 8000, status: "Active", maturity: "2027-06-15", earnings: 480 },
  { id: 2, name: "Regular 3-Month", capital: 4500, status: "Active", maturity: "2027-03-10", earnings: 200 },
];

const mockTransactions = [
  { id: "TX-1042", type: "Deposit", amount: 5000, status: "Approved", date: "2026-12-20" },
  { id: "TX-1038", type: "Investment", amount: 8000, status: "Active", date: "2026-12-18" },
  { id: "TX-1021", type: "Simulated Earnings", amount: 180, status: "Completed", date: "2026-12-15" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar isDashboard />
      <main className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold">Portfolio Overview</h1>
          <p className="text-neutral-500 mt-1">All values are simulated demonstration data</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Capital", value: "$12,500" },
            { label: "Portfolio Value", value: "$13,180" },
            { label: "Simulated Earnings", value: "$680" },
            { label: "Active Investments", value: "2" },
          ].map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-2xl border border-black/5">
              <div className="text-sm text-neutral-500">{s.label}</div>
              <div className="text-2xl font-semibold mt-1">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-black/5">
              <h2 className="font-semibold mb-4">Active Investments</h2>
              <div className="space-y-4">
                {mockInvestments.map((inv) => (
                  <div key={inv.id} className="flex justify-between items-center py-3 border-b border-neutral-100 last:border-0">
                    <div>
                      <div className="font-medium">{inv.name}</div>
                      <div className="text-sm text-neutral-500">Matures {inv.maturity}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${inv.capital.toLocaleString()}</div>
                      <div className="text-xs text-green-600">+${inv.earnings}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/dashboard/invest" className="inline-block mt-4 text-sm font-medium text-accent">
                + New investment
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-black/5">
              <h2 className="font-semibold mb-4">Recent Transactions</h2>
              <div className="space-y-3 text-sm">
                {mockTransactions.map((tx) => (
                  <div key={tx.id} className="flex justify-between">
                    <div>
                      <div className="font-medium">{tx.type}</div>
                      <div className="text-neutral-500">{tx.id} · {tx.date}</div>
                    </div>
                    <div className="text-right">
                      <div>${tx.amount.toLocaleString()}</div>
                      <div className="text-xs text-neutral-500">{tx.status}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/dashboard/transactions" className="inline-block mt-4 text-sm font-medium">
                View all
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-black/5">
              <h3 className="font-semibold mb-2">Notifications</h3>
              <div className="text-sm text-neutral-600 space-y-2">
                <p>Deposit of $5,000 approved</p>
                <p>Gold plan investment is active</p>
              </div>
            </div>
            <Link href="/dashboard/withdraw" className="block bg-black text-white p-6 rounded-2xl text-center font-medium hover:bg-neutral-800">
              Request Withdrawal
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
