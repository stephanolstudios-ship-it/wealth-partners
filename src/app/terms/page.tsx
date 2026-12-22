import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-6 max-w-3xl mx-auto">
      <Link href="/" className="text-sm text-neutral-500 hover:text-black">← Home</Link>
      <h1 className="text-3xl font-semibold mt-6 mb-6">Terms and Conditions</h1>
      <div className="space-y-4 text-neutral-700">
        <p>By using Wealth Partners Inc. you acknowledge that this is a demonstration prototype only.</p>
        <p>No real investment products are offered. All balances, returns, deposits, and withdrawals are simulated.</p>
        <p>Illustrative projections are hypothetical and do not represent guaranteed or expected returns.</p>
        <p>The platform administrators may approve or reject simulated requests for demonstration purposes.</p>
        <p>These terms apply only to this test environment and do not create any binding financial agreement.</p>
      </div>
    </div>
  );
}
