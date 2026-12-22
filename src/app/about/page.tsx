import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-semibold tracking-tight mb-6">About Wealth Partners Inc.</h1>
        <p className="text-lg text-neutral-600 mb-10 leading-relaxed">
          Wealth Partners Inc. is a demonstration platform designed to showcase modern digital wealth management interfaces. It is not a licensed financial institution and does not offer real investment products.
        </p>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-2xl bg-neutral-50">
            <h2 className="text-xl font-semibold mb-3">Vision</h2>
            <p className="text-neutral-600">Clarity and professional design in digital investment experiences.</p>
          </div>
          <div className="p-6 rounded-2xl bg-neutral-50">
            <h2 className="text-xl font-semibold mb-3">Mission</h2>
            <p className="text-neutral-600">Provide realistic simulated tools for understanding portfolio concepts.</p>
          </div>
        </div>
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Investment Philosophy</h2>
          <p className="text-neutral-600 leading-relaxed">
            Demonstration plans illustrate duration, capital allocation, and illustrative return assumptions. All projections are hypothetical and for educational purposes only.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-4">Risk Awareness</h2>
          <p className="text-neutral-600 leading-relaxed">
            This prototype does not constitute financial advice. All activity remains simulated.
          </p>
        </section>
      </main>
    </div>
  );
}
