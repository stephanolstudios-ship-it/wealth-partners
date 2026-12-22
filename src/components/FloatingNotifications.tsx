"use client";

import { useEffect, useState } from "react";

const events = [
  { user: "Demo User #1042", action: "Submitted an investment request", amount: "$10,000", time: "2 minutes ago" },
  { user: "Demo User #0891", action: "Deposit request approved", amount: "$5,000", time: "8 minutes ago" },
  { user: "Demo User #2201", action: "Selected Gold plan", amount: "", time: "15 minutes ago" },
];

export default function FloatingNotifications() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const show = setTimeout(() => setVisible(true), 4000);
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % events.length);
        setVisible(true);
      }, 500);
    }, 12000);
    return () => {
      clearTimeout(show);
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  const e = events[current];

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-xs bg-white/90 backdrop-blur border border-black/10 rounded-2xl shadow-lg p-4 text-sm animate-in slide-in-from-bottom-5">
      <div className="font-medium">{e.user}</div>
      <div className="text-neutral-600">{e.action}</div>
      {e.amount && <div className="font-medium mt-1">{e.amount}</div>}
      <div className="text-xs text-neutral-400 mt-1">{e.time}</div>
    </div>
  );
}
