import WaitlistForm from "@/components/WaitlistForm";

const features = [
  {
    title: "Written from your PRs",
    body: "Relaymark reads merged pull requests and drafts release notes in plain language, grouped by feature, fix and improvement.",
    icon: "M4 6h16M4 12h10M4 18h7",
  },
  {
    title: "Ship everywhere at once",
    body: "Publish one update to email, Slack, a public changelog page and an in-app widget, all from a single click.",
    icon: "M12 4v16m8-8H4",
  },
  {
    title: "On brand by default",
    body: "Set your tone, colors and logo once. Every update looks like your team wrote it, because your team approves it.",
    icon: "M5 13l4 4L19 7",
  },
  {
    title: "See what lands",
    body: "Track opens, clicks and reactions per release, so you know which features users noticed and which need a second push.",
    icon: "M4 19V9m6 10V5m6 14v-7m4 7H2",
  },
];

const steps = [
  { n: "1", title: "Connect GitHub", body: "Install the app on your repo in under a minute." },
  { n: "2", title: "Review the draft", body: "Edit or approve the notes Relaymark writes for each release." },
  { n: "3", title: "Publish", body: "Send it to every channel your users already watch." },
];

const faqs = [
  {
    q: "When does Relaymark launch?",
    a: "We're onboarding the first 200 teams from the waitlist in early 2027. Earlier signups get invited first.",
  },
  {
    q: "Will it be free?",
    a: "There will be a free plan for one project. Waitlist members get 50% off the Pro plan for their first year.",
  },
  {
    q: "Do you store our source code?",
    a: "No. Relaymark reads pull request titles, descriptions and labels only, never the code itself.",
  },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[36rem] max-w-5xl rounded-full bg-brand-600/25 blur-3xl"
      />

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2 text-lg font-bold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600">R</span>
          Relaymark
        </a>
        <nav className="hidden gap-8 text-sm text-gray-400 sm:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how" className="hover:text-white">How it works</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
        </nav>
        <a
          href="#join"
          className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
        >
          Get early access
        </a>
      </header>

      <main className="relative">
        <section className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-20 pt-16 text-center sm:pt-24">
          <span className="mb-6 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-sm text-brand-100">
            Private beta opening soon
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Changelogs your users <span className="text-brand-500">actually read</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-400">
            Relaymark turns your merged pull requests into clear release notes and ships them to email, Slack and your
            app, so every feature you build gets noticed.
          </p>
          <div className="mt-10 flex w-full justify-center">
            <WaitlistForm />
          </div>
          <p className="text-sm text-gray-500">Join 1,200+ product teams on the waitlist. No spam, ever.</p>

          <div className="mt-16 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left shadow-2xl">
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/70" />
              <span className="h-3 w-3 rounded-full bg-amber-400/70" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["New", "Dark mode for the dashboard", "bg-emerald-500/15 text-emerald-300"],
                ["Improved", "Exports are now 3x faster", "bg-sky-500/15 text-sky-300"],
                ["Fixed", "Timezone bug in weekly reports", "bg-amber-500/15 text-amber-300"],
              ].map(([tag, text, cls]) => (
                <div key={text} className="rounded-xl border border-white/5 bg-[#11142a] p-4">
                  <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${cls}`}>{tag}</span>
                  <p className="mt-3 font-medium text-white">{text}</p>
                  <p className="mt-1 text-sm text-gray-500">v2.14 · drafted from 4 PRs</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">Everything a release needs</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">
            Stop writing the same update three times. Write it once, or let Relaymark write it for you.
          </p>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600/20 text-brand-500">
                  <Icon d={f.icon} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-gray-400">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">Live in three steps</h2>
          <ol className="mt-14 grid gap-8 sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-brand-500/50 text-lg font-bold text-brand-500">
                  {s.n}
                </span>
                <h3 className="mt-4 font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-gray-400">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">Questions</h2>
          <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-white">
                  {f.q}
                  <span className="text-gray-500 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-gray-400">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="join" className="mx-auto max-w-4xl px-6 py-20">
          <div className="flex flex-col items-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 px-6 py-14 text-center">
            <h2 className="text-3xl font-bold text-white">Get your invite early</h2>
            <p className="mt-3 max-w-xl text-brand-100">
              Waitlist members get first access and 50% off Pro for a year.
            </p>
            <div className="mt-8 flex w-full justify-center">
              <WaitlistForm compact />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
        © 2026 Relaymark. A demo landing page built with Next.js and Tailwind CSS.
      </footer>
    </div>
  );
}
