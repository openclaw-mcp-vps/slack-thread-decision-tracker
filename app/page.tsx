export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium tracking-wide uppercase">
          Slack Productivity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop losing decisions<br />buried in Slack threads
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          DecisionLog connects to your Slack workspace, automatically detects decisions in conversations, and keeps a searchable log with stakeholders and timelines — so nothing gets lost.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start tracking for $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 14-day trial. Cancel anytime.</p>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🔍</div>
            <h3 className="font-semibold text-white mb-1">Auto-detection</h3>
            <p className="text-sm text-[#8b949e]">AI scans threads for decision keywords and extracts full context automatically.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">👥</div>
            <h3 className="font-semibold text-white mb-1">Stakeholder tracking</h3>
            <p className="text-sm text-[#8b949e]">Know who made each decision and who was involved, pulled straight from Slack.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🗂️</div>
            <h3 className="font-semibold text-white mb-1">Searchable log</h3>
            <p className="text-sm text-[#8b949e]">Filter by channel, date, or person. Find any decision in seconds.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited Slack channels monitored",
              "AI-powered decision extraction",
              "Stakeholder & timeline tracking",
              "Full-text search across all decisions",
              "Slack OAuth — 1-click setup",
              "Email digest of weekly decisions"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started — $19/mo
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">14-day free trial. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does DecisionLog connect to Slack?</h3>
            <p className="text-sm text-[#8b949e]">You authenticate via Slack OAuth in one click. DecisionLog uses a webhook to listen to the channels you choose — no manual copy-pasting required.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What counts as a "decision"?</h3>
            <p className="text-sm text-[#8b949e]">Our AI looks for phrases like "we decided", "going with", "agreed to", and similar signals. You can also manually tag any message as a decision.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my Slack data stored securely?</h3>
            <p className="text-sm text-[#8b949e]">Only decision-related message excerpts are stored, encrypted at rest. We never store full message history or private DMs.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} DecisionLog. All rights reserved.
      </footer>
    </main>
  );
}
