export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-white/30">
          ABOUT LOUDLINE
        </p>

        <h1 className="text-5xl font-medium leading-tight tracking-[-0.05em] md:text-7xl">
          Built because small
          <br />
          businesses deserve
          <br />
          enterprise technology.
        </h1>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-2xl font-medium">Our Mission</h2>

            <p className="leading-8 text-white/60">
              Every missed phone call is a missed opportunity. While large
              companies can afford full-time receptionists and call centers,
              most local service businesses can't.
            </p>

            <p className="mt-6 leading-8 text-white/60">
              LoudLine exists to give every contractor, plumber, electrician,
              roofer, landscaper, and home service business an AI receptionist
              that answers every call professionally, qualifies leads, and books
              appointments automatically.
            </p>
          </div>

          <div>
            <h2 className="mb-6 text-2xl font-medium">What We Believe</h2>

            <ul className="space-y-5 text-white/60">
              <li>✓ Every lead deserves an immediate response.</li>
              <li>✓ AI should save business owners time—not replace people.</li>
              <li>✓ Great customer service starts with answering the phone.</li>
              <li>✓ Technology should feel invisible and reliable.</li>
            </ul>
          </div>
        </div>

        <div className="mt-24 rounded-[32px] border border-white/10 p-12">
          <h3 className="text-3xl font-medium">
            We're just getting started.
          </h3>

          <p className="mt-6 max-w-3xl leading-8 text-white/60">
            LoudLine is focused on building the best AI phone experience for
            service businesses. Every feature we build is designed to help local
            companies answer more calls, book more jobs, and grow faster.
          </p>
        </div>
      </div>
    </main>
  );
}