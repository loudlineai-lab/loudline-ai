export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-white/30">
          TERMS OF SERVICE
        </p>

        <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.05em]">
          Terms
        </h1>

        <div className="mt-16 space-y-10 text-white/60 leading-8">
          <section>
            <h2 className="mb-3 text-2xl text-white">Acceptance</h2>
            <p>
              By using LoudLine AI, you agree to these terms and conditions.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl text-white">Service</h2>
            <p>
              LoudLine AI provides AI-powered phone answering and related
              business automation services.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl text-white">Liability</h2>
            <p>
              We strive for reliable service but cannot guarantee uninterrupted
              availability at all times.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}