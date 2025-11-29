export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Nav */}
      <header className="border-b border-slate-200 sticky top-0 z-20 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-sky-400 to-emerald-400 flex items-center justify-center text-sm font-bold text-white shadow-sm">
              RR
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">
                RevRecover AI
              </span>
              <span className="text-[11px] text-slate-500">
                Revenue recovery for subscriptions
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <button className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50">
              Log in
            </button>
            <button className="px-3 py-1.5 rounded-lg bg-sky-500 text-white font-medium hover:bg-sky-400 shadow-sm shadow-sky-200">
              Get early access
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 space-y-16">
        {/* HERO */}
        <section className="grid gap-10 md:grid-cols-[1.2fr,1fr] items-center relative">
          {/* background blobs */}
          <div className="pointer-events-none absolute -top-24 -left-32 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-0 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] text-emerald-700 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              AI-native dunning for Shopify subscriptions
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
              Stop losing subscription revenue to failed payments.
            </h1>
            <p className="text-sm md:text-[15px] text-slate-600 mb-5 max-w-xl">
              RevRecover AI is an{" "}
              <span className="font-semibold text-slate-900">
                AI revenue recovery brain
              </span>{" "}
              for Shopify subscription brands. It detects failed payments,
              personalizes recovery messages, and optimizes timing across
              email, SMS &amp; WhatsApp — automatically.
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <button className="px-4 py-2 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-400 shadow-sm shadow-sky-200">
                Get early access
              </button>
              <button className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 hover:bg-slate-50">
                Watch product walkthrough
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              No engineers needed. Connect your store in under 15 minutes.
            </p>

            <div className="mt-5 flex flex-wrap gap-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-3 py-1">
                <span className="text-base">💳</span> Fewer failed renewals
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-3 py-1">
                <span className="text-base">🤖</span> AI-optimized messaging
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-3 py-1">
                <span className="text-base">📈</span> Clear revenue impact
              </span>
            </div>
          </div>

          {/* Fake browser mock */}
          <div className="relative z-10">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-lg shadow-sky-100 overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center justify-between px-3 py-2 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] text-slate-500 truncate max-w-[70%]">
                    app.revrecover.ai / dashboard
                  </div>
                </div>
                <div className="w-8" />
              </div>

              {/* Inner content */}
              <div className="p-4 md:p-5 bg-gradient-to-br from-sky-50 via-white to-emerald-50">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xs font-medium text-slate-700">
                    Recovered this month
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                    +28% vs last month
                  </span>
                </div>
                <div className="text-3xl font-semibold mb-1 flex items-baseline gap-1">
                  <span className="animate-[pulse_2.4s_ease-in-out_infinite]">
                    €12,480
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mb-4">
                  From 319 recovered subscriptions
                </div>

                {/* Flowing chart */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                    <span>Recovered revenue trend</span>
                    <span>Last 30 days</span>
                  </div>
                  <div className="relative h-24 rounded-xl bg-slate-100 overflow-hidden">
                    <div className="absolute inset-0 opacity-70 pointer-events-none">
                      <div className="absolute w-[160%] h-full bg-gradient-to-r from-transparent via-sky-300/60 to-transparent animate-[slide_8s_linear_infinite]" />
                    </div>
                    <div className="absolute inset-x-3 bottom-3 flex items-end gap-1">
                      {[30, 45, 50, 65, 55, 70, 80].map((v, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-full bg-sky-400/70"
                          style={{ height: `${v}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div className="rounded-xl border border-slate-200 bg-white/80 p-3">
                    <div className="text-slate-500 mb-1">Recovery rate</div>
                    <div className="text-lg font-semibold text-slate-900 mb-0.5">
                      63.4%
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Top 9% in your category
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white/80 p-3">
                    <div className="text-slate-500 mb-1">At-risk MRR</div>
                    <div className="text-lg font-semibold text-amber-500 mb-0.5">
                      €3,920
                    </div>
                    <div className="text-[10px] text-slate-500">
                      42 customers flagged for churn
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="space-y-6">
          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
            The problem
          </div>
          <div className="grid gap-8 md:grid-cols-2 items-start">
            <div>
              <h2 className="text-xl font-semibold mb-3">
                Failed payments quietly kill your subscription business.
              </h2>
              <p className="text-sm text-slate-600 mb-3">
                Card declines, expirations and generic &quot;your payment
                failed&quot; emails can wipe out a huge chunk of your MRR —
                without you even seeing the full picture.
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>
                  • Up to{" "}
                  <span className="font-semibold">10–20% of MRR</span> can be
                  lost to failed payments.
                </li>
                <li>
                  • Default dunning flows are{" "}
                  <span className="font-semibold">dumb and generic</span> — same
                  timing, same message, same channel for everyone.
                </li>
                <li>
                  • Existing tools force you into complex flow builders and
                  still don&apos;t adapt to your customers.
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-3 gap-3 text-[11px]">
              <div className="rounded-xl border border-slate-200 bg-white p-3 flex flex-col justify-between shadow-sm">
                <div className="text-slate-500 mb-1">Failed payment rate</div>
                <div className="text-lg font-semibold text-slate-900 mb-0.5">
                  5–15%
                </div>
                <div className="text-slate-500">Of recurring attempts.</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 flex flex-col justify-between shadow-sm">
                <div className="text-slate-500 mb-1">Typical recovery</div>
                <div className="text-lg font-semibold text-slate-900 mb-0.5">
                  20–40%
                </div>
                <div className="text-slate-500">
                  With basic dunning emails.
                </div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 flex flex-col justify-between shadow-sm">
                <div className="text-emerald-700 mb-1">
                  Target with RevRecover
                </div>
                <div className="text-lg font-semibold text-emerald-800 mb-0.5">
                  40–70%
                </div>
                <div className="text-emerald-700/80">
                  Depending on vertical &amp; volume.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SOLUTION / FEATURES */}
        <section className="space-y-6">
          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
            The solution
          </div>
          <h2 className="text-xl font-semibold">
            An AI brain that recovers more revenue with zero manual flows.
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            RevRecover AI plugs into your Shopify subscription stack, watches
            every failed payment, and creates a{" "}
            <span className="font-semibold text-slate-900">
              personalized recovery plan
            </span>{" "}
            for each customer — choosing the best message, channel and timing
            based on their history.
          </p>

          <div className="grid gap-6 lg:grid-cols-[1.1fr,1fr] items-start">
            <div className="grid gap-4 md:grid-cols-3 text-sm">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-xs font-semibold text-slate-900 mb-1.5">
                  AI-personalized dunning
                </div>
                <p className="text-slate-600 text-[13px]">
                  Every failed payment triggers a tailored recovery sequence. We
                  look at LTV, plan type, geography and behaviour to decide how
                  to reach out and what to say.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-xs font-semibold text-slate-900 mb-1.5">
                  Smart timing &amp; channels
                </div>
                <p className="text-slate-600 text-[13px]">
                  The AI learns when your customers are most likely to update
                  their card and which channels they respond to — email, SMS or
                  WhatsApp — then adapts automatically.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-xs font-semibold text-slate-900 mb-1.5">
                  Continuous experiments
                </div>
                <p className="text-slate-600 text-[13px]">
                  Subject lines, tones, timing — always testing in the
                  background and shifting towards what recovers more revenue.
                </p>
              </div>
            </div>

            {/* Mini experiments mock */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-md shadow-sky-50 overflow-hidden text-[11px]">
              <div className="flex items-center justify-between px-3 py-2 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] text-slate-500 truncate max-w-[70%]">
                    app.revrecover.ai / experiments
                  </div>
                </div>
                <div className="w-8" />
              </div>

              <div className="p-4 bg-gradient-to-br from-slate-50 via-white to-sky-50">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-[11px] font-medium text-slate-800">
                      Subject line experiment
                    </div>
                    <div className="text-[10px] text-slate-500">
                      EU customers — card update emails
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                    A/B/C test
                  </span>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 truncate">
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 mr-1">
                        A
                      </span>
                      <span className="text-slate-800">
                        We&apos;re holding your next order
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-emerald-600 font-medium">
                        41.2% open
                      </div>
                      <div className="text-[10px] text-slate-500">+8.4 pts</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 truncate">
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 mr-1">
                        B
                      </span>
                      <span className="text-slate-800">
                        2 clicks to keep your subscription alive
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-slate-700">
                        36.7% open
                      </div>
                      <div className="text-[10px] text-slate-500">
                        baseline
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 truncate">
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 mr-1">
                        C
                      </span>
                      <span className="text-slate-800">
                        Your payment failed — fix it in 10 seconds
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-slate-700">
                        33.1% open
                      </div>
                      <div className="text-[10px] text-slate-500">-3.6 pts</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-500 mb-2">
                  <span>Auto-applying winner after 1,000 sends.</span>
                  <button className="text-sky-500 hover:underline">
                    Edit test
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
                  <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-2">
                    <div className="text-slate-500 mb-0.5">Expected uplift</div>
                    <div className="text-emerald-600 font-medium text-[11px]">
                      +9–14% recovery
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-2">
                    <div className="text-slate-500 mb-0.5">Channels tested</div>
                    <div className="text-slate-700 text-[11px]">
                      Email → SMS follow-up
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="space-y-6">
          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
            How it works
          </div>
          <h2 className="text-xl font-semibold">Up and running in 3 steps.</h2>
          <div className="grid gap-4 md:grid-cols-3 text-sm">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-semibold text-slate-900 mb-1.5">
                1. Connect your stack
              </div>
              <p className="text-slate-600 text-[13px]">
                Connect Shopify and your subscription app (Recharge, Skio, or
                Shopify Subscriptions). We start listening for failed payments
                instantly.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-semibold text-slate-900 mb-1.5">
                2. Let the AI design flows
              </div>
              <p className="text-slate-600 text-[13px]">
                RevRecover analyzes your history and generates optimized
                recovery messages and schedules. You approve once — we handle
                the rest.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs font-semibold text-slate-900 mb-1.5">
                3. Watch recovered MRR grow
              </div>
              <p className="text-slate-600 text-[13px]">
                Track recovered MRR, recovery rate and high-risk cohorts from
                one dashboard. See exactly how much extra revenue you&apos;re
                getting each month.
              </p>
            </div>
          </div>
        </section>

        {/* PRICING + REAL FORM */}
        <section className="space-y-6">
          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
            Early access
          </div>
          <div className="grid gap-6 md:grid-cols-[1.1fr,1fr] items-start">
            {/* Pricing / copy */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">
                Simple early-access pricing.
              </h2>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm max-w-md">
                <div className="text-sm font-semibold mb-1">
                  Early access plan
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <div className="text-3xl font-semibold text-slate-900">
                    €49
                  </div>
                  <div className="text-xs text-slate-500">/ month</div>
                </div>
                <p className="text-[13px] text-slate-600 mb-3">
                  First 3 months:{" "}
                  <span className="font-semibold text-slate-900">
                    0% of recovered revenue
                  </span>
                  . Unlimited recovered payments while we&apos;re in beta.
                </p>
                <ul className="space-y-1.5 text-[13px] text-slate-600 mb-4">
                  <li>• Email-based recovery</li>
                  <li>• Real-time dashboard &amp; insights</li>
                  <li>• Priority support &amp; roadmap access</li>
                </ul>
                <p className="text-[11px] text-slate-500">
                  After early access, usage-based pricing will apply. Existing
                  customers keep their legacy plan.
                </p>
              </div>
            </div>

            {/* REAL FORM (Formspree-ready) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold mb-2">
                Apply for early access
              </h3>
              <p className="text-[13px] text-slate-600 mb-4">
                Tell us a bit about your brand and we&apos;ll reach out with
                onboarding details and a link to connect your store.
              </p>

              {/*
                To make this form actually send you emails:
                1. Go to https://formspree.io
                2. Create a new form, copy the "form endpoint" URL
                3. Replace YOUR_FORM_ID below with the ID from Formspree
              */}
              <form
                action="https://formspree.io/f/mnnkelzj"
                method="POST"
                className="space-y-3 text-sm"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-700">
                      Full name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Alex Murphy"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-700">
                      Work email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="founder@brand.co"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Store URL
                  </label>
                  <input
                    type="url"
                    name="store_url"
                    required
                    placeholder="https://yourbrand.com"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-700">
                      Monthly subscription revenue
                    </label>
                    <select
                      name="mrr_range"
                      required
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a range
                      </option>
                      <option>&lt; €10k</option>
                      <option>€10k – €30k</option>
                      <option>€30k – €75k</option>
                      <option>&gt; €75k</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-700">
                      Subscription platform
                    </label>
                    <select
                      name="platform"
                      required
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Choose one
                      </option>
                      <option>Shopify Subscriptions</option>
                      <option>Recharge</option>
                      <option>Skio</option>
                      <option>Loop</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Biggest churn / dunning headache
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    placeholder="Tell us in 1–2 sentences so we can tailor your setup."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-medium hover:bg-sky-400 shadow-sm shadow-sky-200"
                >
                  Submit application
                </button>
                <p className="text-[11px] text-slate-500">
                  We&apos;ll review your application and get back to you within
                  a few days. No spam, ever.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="space-y-4 border border-slate-200 bg-gradient-to-r from-sky-50 via-white to-emerald-50 rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-sm">
          <div>
            <h2 className="text-lg font-semibold mb-1">
              Ready to stop leaking subscription revenue?
            </h2>
            <p className="text-sm text-slate-600">
              Join the early access list and be one of the first brands to use
              an AI-native revenue recovery engine — before your competitors do.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 text-sm">
            <button className="px-4 py-2 rounded-xl bg-sky-500 text-white font-medium hover:bg-sky-400 shadow-sm shadow-sky-200">
              Get early access
            </button>
            <button className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50">
              Book a 15-minute intro call
            </button>
          </div>
        </section>
      </main>

      {/* keyframes for chart */}
      <style>{`
        @keyframes slide {
          0%, 100% { transform: translateX(-25%); }
          50% { transform: translateX(25%); }
        }
      `}</style>
    </div>
  );
}
