import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/admin" className="font-semibold">Wealth Partners Admin</Link>
          <div className="flex gap-6 text-sm">
            <Link href="/admin">Overview</Link>
            <Link href="/admin/users">Users</Link>
            <Link href="/admin/transactions">Transactions</Link>
            <Link href="/dashboard">User View</Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-semibold mb-8">Admin Overview</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Demo Users", value: "128" },
            { label: "Simulated Capital", value: "$1.24M" },
            { label: "Pending Deposits", value: "7" },
            { label: "Pending Withdrawals", value: "3" },
          ].map((m) => (
            <div key={m.label} className="bg-white p-6 rounded-2xl border">
              <div className="text-sm text-neutral-500">{m.label}</div>
              <div className="text-2xl font-semibold mt-1">{m.value}</div>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-2xl border">
          <h2 className="font-semibold mb-4">Recent Activity</h2>
          <div className="text-sm text-neutral-600 space-y-2">
            <p>Demo User #1042 submitted investment request — $10,000</p>
            <p>Deposit approved for Demo User #0891</p>
            <p>Withdrawal request pending review</p>
          </div>
        </div>
      </main>
    </div>
  );
}
