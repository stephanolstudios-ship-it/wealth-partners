import Link from "next/link";

const users = [
  { id: "U-1042", name: "Alex Chen", email: "alex@demo.com", status: "Active", capital: "$12,500" },
  { id: "U-0891", name: "Jordan Lee", email: "jordan@demo.com", status: "Active", capital: "$8,200" },
  { id: "U-2201", name: "Sam Rivera", email: "sam@demo.com", status: "Pending", capital: "$0" },
];

export default function AdminUsersPage() {
  return (
    <div className="min-h-screen bg-neutral-50 pt-24 px-6 pb-16 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">Users</h1>
        <Link href="/admin" className="text-sm">← Back to Admin</Link>
      </div>
      <div className="bg-white rounded-2xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-neutral-50 border-b">
            <tr>
              <th className="text-left p-4">ID</th>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Capital</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b last:border-0">
                <td className="p-4 font-mono text-xs">{u.id}</td>
                <td className="p-4">{u.name}</td>
                <td className="p-4">{u.email}</td>
                <td className="p-4">{u.status}</td>
                <td className="p-4">{u.capital}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
