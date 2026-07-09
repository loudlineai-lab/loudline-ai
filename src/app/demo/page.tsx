export default function DemoPage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-white/30">
          BOOK A DEMO
        </p>

        <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.05em] leading-tight">
          See LoudLine
          <br />
          answer a real call.
        </h1>

        <p className="mt-8 text-lg text-white/50 leading-8 max-w-2xl mx-auto">
          In a 15-minute demo we'll show you exactly how LoudLine answers
          missed calls, qualifies leads, books appointments, and integrates
          with your business.
        </p>

        <div className="mt-14">
          <a
            href="https://cal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-white px-8 py-4 text-black font-medium transition hover:scale-[1.03]"
          >
            Book Your Demo
          </a>
        </div>

        <p className="mt-10 text-sm text-white/30">
          (We'll replace this with your real booking link later.)
        </p>
      </div>
    </main>
  );
}