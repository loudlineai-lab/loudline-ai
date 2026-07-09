export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-32 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-white/30">
          CONTACT
        </p>

        <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.05em] leading-tight">
          Let's talk about
          <br />
          your business.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-white/50">
          Tell us a little about your business and we'll show you how LoudLine
          can answer more calls, qualify more leads, and book more jobs.
        </p>

        <div className="mt-20 grid gap-20 lg:grid-cols-2">
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 outline-none transition focus:border-white/30"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 outline-none transition focus:border-white/30"
            />

            <input
              type="text"
              placeholder="Business Name"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 outline-none transition focus:border-white/30"
            />

            <textarea
              rows={6}
              placeholder="Tell us about your business..."
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 outline-none transition focus:border-white/30"
            />

            <button
              type="submit"
              className="rounded-full bg-white px-8 py-4 font-medium text-black transition hover:scale-[1.02]"
            >
              Send Message
            </button>
          </form>

          <div>
            <div className="rounded-[32px] border border-white/10 p-10">
              <h2 className="text-2xl font-medium">
                Prefer to book a call?
              </h2>

              <p className="mt-5 leading-8 text-white/50">
                Skip the email and schedule a quick 15-minute walkthrough.
                We'll show you exactly how LoudLine works and answer any
                questions you have.
              </p>

              <a
                href="/demo"
                className="mt-10 inline-flex rounded-full border border-white px-6 py-3 transition hover:bg-white hover:text-black"
              >
                Book a Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}