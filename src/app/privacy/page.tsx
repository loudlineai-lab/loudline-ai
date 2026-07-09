export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-white/30">
          PRIVACY POLICY
        </p>

        <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.05em]">
          Privacy
        </h1>

        <div className="mt-16 space-y-10 text-white/60 leading-8">
          <section>
            <h2 className="mb-3 text-2xl text-white">Information We Collect</h2>
            <p>
              We collect information you provide through contact forms, demo
              requests, and communications with LoudLine AI.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl text-white">How We Use It</h2>
            <p>
              We use your information to respond to inquiries, schedule demos,
              improve our services, and communicate with you regarding
              LoudLine AI.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl text-white">Your Privacy</h2>
            <p>
              We do not sell your personal information. We only use it to
              provide and improve our services.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}