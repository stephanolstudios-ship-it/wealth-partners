import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-6 max-w-3xl mx-auto">
      <Link href="/" className="text-sm text-neutral-500 hover:text-black">← Home</Link>
      <h1 className="text-3xl font-semibold mt-6 mb-6">Privacy Policy</h1>
      <div className="prose prose-neutral max-w-none text-neutral-700 space-y-4">
        <p>This is a demonstration platform. No real personal data beyond basic registration fields is collected or stored for commercial purposes.</p>
        <p>Any information entered is used solely to simulate platform functionality within this prototype. We do not sell, share, or process data for advertising.</p>
        <p>Because this is a test environment, do not enter real sensitive information such as actual bank details, government IDs, or real cryptocurrency wallet addresses.</p>
        <p>Last updated: December 2026</p>
      </div>
    </div>
  );
}
