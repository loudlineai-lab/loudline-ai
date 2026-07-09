export default function PricingPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-white/30">
          PRICING
        </p>

        <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.05em]">
          Simple pricing.
          <br />
          More booked jobs.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-white/50">
          No long-term contracts. No surprise fees. Just an AI receptionist
          that answers every call and helps grow your business.
        </p>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          <div className="rounded-[32px] border border-white/10 p-10">
            <p className="text-white/40">Starter</p>

            <h2 className="mt-4 text-5xl font-medium">
              $299
              <span className="text-xl text-white/40">/mo</span>
            </h2>

            <ul className="mt-10 space-y-4 text-white/60">
              <li>✓ 24/7 AI Call Answering</li>
              <li>✓ Appointment Booking</li>
              <li>✓ Lead Qualification</li>
              <li>✓ Email Notifications</li>
            </ul>
          </div>

          <div className="rounded-[32px] border border-white p-10">
            <p className="text-white">Most Popular</p>

            <h2 className="mt-4 text-5xl font-medium">
              $599
              <span className="text-xl text-white/40">/mo</span>
            </h2>

            <ul className="mt-10 space-y-4 text-white/80">
              <li>✓ Everything in Starter</li>
              <li>✓ CRM Integration</li>
              <li>✓ SMS Follow-up</li>
              <li>✓ Custom AI Training</li>
            </ul>
          </div>

          <div className="rounded-[32px] border border-white/10 p-10">
            <p className="text-white/40">Enterprise</p>

            <h2 className="mt-4 text-5xl font-medium">
              Custom
            </h2>

            <ul className="mt-10 space-y-4 text-white/60">
              <li>✓ Unlimited Calls</li>
              <li>✓ Multi-location Support</li>
              <li>✓ API Access</li>
              <li>✓ Dedicated Support</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}