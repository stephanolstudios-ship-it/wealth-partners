"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold">Wealth Partners</Link>
          <Link href="/" className="text-sm flex items-center gap-1 hover:text-neutral-600"><ArrowLeft className="w-4 h-4" /> Back</Link>
        </div>
      </nav>

      <main className="pt-28 pb-20 px-6 max-w-xl mx-auto">
        <h1 className="text-4xl font-semibold tracking-tight mb-4">Contact</h1>
        <p className="text-neutral-600 mb-8">Send a demonstration support message. Indicative response time: 20–30 minutes (example only).</p>

        {submitted ? (
          <div className="p-6 bg-neutral-50 rounded-2xl text-center">
            <p className="font-medium">Message received (demo).</p>
            <p className="text-sm text-neutral-500 mt-2">In the full system this would create a support ticket.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Category</label>
              <select className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl">
                <option>General inquiry</option>
                <option>Investment question</option>
                <option>Account issue</option>
                <option>Technical support</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea rows={5} className="w-full mt-1 px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-black" required />
            </div>
            <button type="submit" className="btn-primary w-full">Send message</button>
          </form>
        )}
      </main>
    </div>
  );
}
