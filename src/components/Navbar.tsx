"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar({ isDashboard = false }: { isDashboard?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const publicLinks = [
    { href: "/about", label: "About" },
    { href: "/plans", label: "Plans" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/contact", label: "Contact" },
  ];

  const dashLinks = [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/invest", label: "Invest" },
    { href: "/dashboard/transactions", label: "Transactions" },
    { href: "/dashboard/withdraw", label: "Withdraw" },
    { href: "/dashboard/support", label: "Support" },
    { href: "/dashboard/referrals", label: "Referrals" },
  ];

  const links = isDashboard ? dashLinks : publicLinks;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Tesla Wealth Partners Inc.
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hover:text-neutral-600 transition ${pathname === l.href ? "font-medium text-black" : "text-neutral-600"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {isDashboard && (
            <button className="p-2 hover:bg-black/5 rounded-full">
              <Bell className="w-5 h-5" />
            </button>
          )}
          {isDashboard ? (
            <Link href="/" className="text-sm px-4 py-2 hover:bg-black/5 rounded-full">
              Exit
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium px-4 py-2 hover:bg-black/5 rounded-full">
                Log in
              </Link>
              <Link href="/register" className="btn-primary text-sm !px-5 !py-2">
                Get Started
              </Link>
            </>
          )}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/5 bg-white px-6 py-4 space-y-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block py-2" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
