"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function SupportPage() {
  const [tickets, setTickets] = useState([
    { id: 1, subject: "Question about maturity", status: "Resolved", date: "2026-12-10" },
  ]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTickets([{ id: Date.now(), subject, status: "Open", date: new Date().toISOString().split("T")[0] }, ...tickets]);
    setSubject("");
    setMessage("");
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar isDashboard />
      <main className="pt-24 pb-16 px-6 max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold">Support</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">
            New Ticket
          </button>
        </div>
        <p className="text-sm text-neutral-500 mb-6">Indicative response time: 20–30 minutes (example only)</p>

        {showForm && (
          <form onSubmit={submit} className="bg-white p-6 rounded-2xl border mb-6 space-y-4">
            <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="w-full px-4 py-3 border rounded-xl" required />
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Describe your issue" rows={4} className="w-full px-4 py-3 border rounded-xl" required />
            <button type="submit" className="btn-primary">Submit</button>
          </form>
        )}

        <div className="space-y-3">
          {tickets.map((t) => (
            <div key={t.id} className="bg-white p-5 rounded-2xl border flex justify-between">
              <div>
                <div className="font-medium">{t.subject}</div>
                <div className="text-sm text-neutral-500">{t.date}</div>
              </div>
              <span className="text-sm">{t.status}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
