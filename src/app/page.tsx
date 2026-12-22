import Navbar from "@/components/Navbar";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, BarChart3 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Demonstration Platform — All Values Simulated
          </div>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight mb-6">
            Sophisticated wealth management,<br />
            <span className="text-neutral-500">designed for clarity.</span>
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-10">
            Explore investment plans, track simulated portfolios, and experience a premium wealth management interface. All activity is for demonstration only.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="btn-accent flex items-center gap-2">
              Open Demo Account <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/plans" className="btn-primary">View Investment Plans</Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: "Investment Plans", desc: "Regular, Gold, and Premium categories with live illustrative calculator." },
              { icon: BarChart3, title: "Portfolio Clarity", desc: "Dashboard with simulated performance, transactions, and maturity tracking." },
              { icon: Shield, title: "Full Admin Control", desc: "Role-based dashboards, approval workflows, and complete audit trail." },
            ].map((f) => (
              <div key={f.title} className="bg-white p-8 rounded-2xl shadow-sm border border-black/5">
                <f.icon className="w-6 h-6 mb-4 text-accent" />
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-4">Experience the platform</h2>
        <p className="text-neutral-600 mb-8">Create a demo account or jump straight into the dashboards.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link href="/register" className="btn-accent">Get Started</Link>
          <Link href="/dashboard" className="btn-primary">User Dashboard</Link>
          <Link href="/admin" className="btn-primary">Admin Dashboard</Link>
        </div>
      </section>

      <footer className="border-t border-black/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8 text-sm text-neutral-500">
          <div>
            <div className="font-semibold text-black mb-2">Wealth Partners Inc.</div>
            <p>Demonstration investment platform. Not a live financial service.</p>
          </div>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-black">Privacy</Link>
            <Link href="/terms" className="hover:text-black">Terms</Link>
            <Link href="/contact" className="hover:text-black">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
