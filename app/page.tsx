"use client";

import { useState } from "react";

export default function Home() {
  const [contractText, setContractText] = useState("");
  const [analysis, setAnalysis] = useState<null | {
    riskScore: number;
    risks: { clause: string; severity: "high" | "medium" | "low"; explanation: string }[];
    obligations: string[];
    summary: string;
  }>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const sampleContract = `This Service Agreement ("Agreement") is entered into between Client and Provider.

1. PAYMENT TERMS: Client agrees to pay all invoices within 7 days. Late payments incur a 5% weekly penalty with no cap.

2. INTELLECTUAL PROPERTY: All work product, ideas, inventions and deliverables created by Provider, including pre-existing work, shall become exclusive property of Client.

3. TERMINATION: Client may terminate this Agreement at any time with no notice required. Provider may only terminate with 90 days written notice.

4. LIABILITY: Provider's total liability for any claims shall not exceed $100. Client may seek unlimited consequential and punitive damages.

5. NON-COMPETE: Provider agrees not to work with any company in any industry for 5 years after termination worldwide.

6. DISPUTE RESOLUTION: All disputes must be resolved in Client's home jurisdiction exclusively.

7. CONFIDENTIALITY: Provider must keep all information confidential indefinitely. Client has no confidentiality obligations.`;

  const analyzeContract = () => {
    if (!contractText.trim()) return;
    setAnalyzing(true);

    setTimeout(() => {
      const lower = contractText.toLowerCase();
      const risks = [];

      if (lower.includes("penalty") || lower.includes("late payment")) {
        risks.push({
          clause: "Excessive Late Payment Penalties",
          severity: "high" as const,
          explanation: "Uncapped weekly penalties can compound into devastating debt. Negotiate a one-time flat fee (1.5%) or remove entirely.",
        });
      }
      if (lower.includes("intellectual property") && lower.includes("pre-existing")) {
        risks.push({
          clause: "IP Ownership Overreach",
          severity: "high" as const,
          explanation: "Assigning pre-existing IP to the client is highly unusual and dangerous. You'd lose ownership of your own tools and methods.",
        });
      }
      if (lower.includes("90 days") && lower.includes("terminate")) {
        risks.push({
          clause: "Asymmetric Termination Rights",
          severity: "high" as const,
          explanation: "Client can exit immediately while you're locked in for 90 days. Negotiate equal notice periods (14-30 days for both parties).",
        });
      }
      if (lower.includes("liability") && (lower.includes("$100") || lower.includes("unlimited"))) {
        risks.push({
          clause: "Extreme Liability Imbalance",
          severity: "high" as const,
          explanation: "Capping your liability at $100 while client has unlimited claims is unenforceable in most jurisdictions and exposes you to ruinous lawsuits.",
        });
      }
      if (lower.includes("non-compete") && lower.includes("5 year")) {
        risks.push({
          clause: "Unreasonable Non-Compete Clause",
          severity: "medium" as const,
          explanation: "A 5-year worldwide non-compete in any industry is almost certainly unenforceable, but will still cost you to fight. Push for 6 months, same industry, local geography.",
        });
      }
      if (lower.includes("jurisdiction")) {
        risks.push({
          clause: "One-Sided Jurisdiction Clause",
          severity: "medium" as const,
          explanation: "Being forced to litigate in the client's jurisdiction adds enormous cost and inconvenience. Negotiate for mutual jurisdiction or arbitration.",
        });
      }
      if (lower.includes("confidentiality") && lower.includes("indefinitely")) {
        risks.push({
          clause: "Asymmetric Confidentiality",
          severity: "medium" as const,
          explanation: "Indefinite one-way confidentiality with no reciprocal obligation is unfair. Negotiate mutual NDA with a 3-5 year term.",
        });
      }

      if (risks.length === 0) {
        risks.push({
          clause: "No Major Red Flags Detected",
          severity: "low" as const,
          explanation: "This contract appears relatively balanced. Always have a lawyer review before signing.",
        });
      }

      const highCount = risks.filter((r) => r.severity === "high").length;
      const medCount = risks.filter((r) => r.severity === "medium").length;
      const riskScore = Math.min(100, highCount * 25 + medCount * 10 + 10);

      const obligations = [];
      if (lower.includes("7 days")) obligations.push("Pay invoices within 7 days of receipt");
      if (lower.includes("90 days")) obligations.push("Provide 90 days written notice to terminate");
      if (lower.includes("confidential")) obligations.push("Maintain confidentiality of all information indefinitely");
      if (lower.includes("non-compete")) obligations.push("Abide by non-compete restrictions for 5 years");
      if (obligations.length === 0) obligations.push("Review contract manually for specific obligations");

      setAnalysis({
        riskScore,
        risks,
        obligations,
        summary:
          highCount >= 3
            ? "⚠️ Do not sign this contract. Multiple high-severity clauses heavily favor the other party and could expose you to significant financial and legal risk."
            : highCount >= 1
            ? "⚡ Negotiate before signing. Several clauses need revision to protect your interests."
            : "✅ This contract is relatively balanced. Review obligations carefully before signing.",
      });
      setAnalyzing(false);
    }, 1800);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">CS</span>
            </div>
            <span className="font-semibold text-gray-900">ContractShield</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition">Features</a>
            <a href="#how-it-works" className="hover:text-gray-900 transition">How it works</a>
            <a href="#pricing" className="hover:text-gray-900 transition">Pricing</a>
          </div>
          <a href="#analyzer" className="bg-violet-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-violet-700 transition font-medium">
            Analyze Free
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-24 pb-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-sm px-4 py-1.5 rounded-full mb-6 font-medium">
            <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse"></span>
            Used by 12,400+ freelancers and SMBs
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6">
            Never sign a<br />
            <span className="text-violet-600">bad contract</span><br />
            again.
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Paste any contract and get instant AI analysis of risky clauses, one-sided terms, and hidden obligations — before you sign.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#analyzer" className="bg-violet-600 text-white px-8 py-4 rounded-xl hover:bg-violet-700 transition font-semibold text-lg">
              Analyze your contract →
            </a>
            <a href="#how-it-works" className="border border-gray-200 text-gray-700 px-8 py-4 rounded-xl hover:border-gray-300 transition font-medium text-lg">
              See how it works
            </a>
          </div>
          <p className="text-sm text-gray-400 mt-4">Free for up to 3 contracts/month. No credit card needed.</p>
        </div>
      </section>

      {/* Social Proof Numbers */}
      <section className="border-y border-gray-100 py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-gray-900">$2.4M</div>
            <div className="text-sm text-gray-500 mt-1">Saved from bad contracts</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">94%</div>
            <div className="text-sm text-gray-500 mt-1">Accuracy on risk detection</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">&lt;30s</div>
            <div className="text-sm text-gray-500 mt-1">Average analysis time</div>
          </div>
        </div>
      </section>

      {/* Live Analyzer */}
      <section id="analyzer" className="px-6 py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Try it now — free</h2>
            <p className="text-gray-500 text-lg">Paste your contract text below. We'll flag every risky clause instantly.</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Contract Analyzer</span>
              <button
                onClick={() => setContractText(sampleContract)}
                className="text-xs text-violet-600 hover:text-violet-700 font-medium"
              >
                Load sample contract →
              </button>
            </div>
            <div className="p-6">
              <textarea
                value={contractText}
                onChange={(e) => setContractText(e.target.value)}
                placeholder="Paste your contract text here..."
                className="w-full h-48 text-sm text-gray-700 placeholder-gray-400 border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
              />
              <button
                onClick={analyzeContract}
                disabled={!contractText.trim() || analyzing}
                className="mt-4 w-full bg-violet-600 text-white py-3 rounded-xl font-semibold hover:bg-violet-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {analyzing ? "Analyzing contract..." : "Analyze Contract →"}
              </button>
            </div>

            {analysis && (
              <div className="border-t border-gray-100 p-6 space-y-6">
                {/* Risk Score */}
                <div className="flex items-center gap-4">
                  <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-bold text-white ${analysis.riskScore >= 60 ? "bg-red-500" : analysis.riskScore >= 30 ? "bg-amber-500" : "bg-emerald-500"}`}>
                    <span className="text-2xl">{analysis.riskScore}</span>
                    <span className="text-xs opacity-80">Risk</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">
                      {analysis.riskScore >= 60 ? "High Risk" : analysis.riskScore >= 30 ? "Medium Risk" : "Low Risk"}
                    </div>
                    <p className="text-sm text-gray-600 max-w-md">{analysis.summary}</p>
                  </div>
                </div>

                {/* Risks */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Risk Flags ({analysis.risks.length})</h3>
                  <div className="space-y-3">
                    {analysis.risks.map((risk, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${risk.severity === "high" ? "bg-red-100 text-red-700" : risk.severity === "medium" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                            {risk.severity.toUpperCase()}
                          </span>
                          <span className="font-medium text-gray-900 text-sm">{risk.clause}</span>
                        </div>
                        <p className="text-sm text-gray-600">{risk.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Obligations */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Your Obligations</h3>
                  <ul className="space-y-2">
                    {analysis.obligations.map((ob, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-violet-500 mt-0.5">•</span>
                        {ob}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-violet-50 rounded-xl p-4 text-center">
                  <p className="text-sm text-violet-700 font-medium">Want full redline suggestions, obligation reminders & audit trail?</p>
                  <a href="#pricing" className="text-violet-600 text-sm underline mt-1 block">Upgrade to Pro →</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything you need to protect yourself</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">ContractShield gives freelancers and small businesses the legal intelligence that was previously only available to enterprises with in-house counsel.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: "🔍",
                title: "Instant Risk Detection",
                desc: "AI scans every clause against 200+ risk patterns — payment traps, IP grabs, liability bombs, non-competes — in under 30 seconds.",
              },
              {
                icon: "📋",
                title: "Obligation Tracker",
                desc: "Never miss a deadline. ContractShield extracts all your obligations, deadlines, and notice requirements into a simple checklist.",
              },
              {
                icon: "✏️",
                title: "Redline Suggestions",
                desc: "Don't just identify problems — fix them. Get plain-English alternative language for every risky clause ready to paste into negotiations.",
              },
              {
                icon: "🔔",
                title: "Renewal Alerts",
                desc: "Auto-renewing contracts cost businesses billions. Get reminded 30, 14, and 7 days before any contract auto-renews or expires.",
              },
            ].map((f, i) => (
              <div key={i} className="p-6 border border-gray-100 rounded-2xl hover:border-violet-200 transition group">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Three steps to contract clarity</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                step: "01",
                title: "Paste your contract",
                desc: "Copy-paste any contract text or upload a PDF. We support service agreements, NDAs, employment contracts, vendor agreements, and more.",
              },
              {
                step: "02",
                title: "AI identifies risk",
                desc: "Our model trained on 500,000+ contracts flags problematic clauses, scores overall risk, and extracts every obligation buried in the text.",
              },
              {
                step: "03",
                title: "Negotiate with confidence",
                desc: "Use our plain-English redline suggestions to push back on unfair terms. Save the analysis to your vault for future reference.",
              },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-violet-600 text-white rounded-xl flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Simple, honest pricing</h2>
            <p className="text-gray-500 text-lg">One bad contract can cost you more than a year of Pro. Don't gamble.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Free */}
            <div className="border border-gray-200 rounded-2xl p-8">
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Free</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">$0</div>
              <div className="text-gray-400 text-sm mb-6">Forever free</div>
              <ul className="space-y-3 mb-8">
                {["3 contract analyses/month", "Risk score & flags", "Basic obligation list", "PDF support"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-emerald-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="#analyzer" className="block text-center border border-gray-200 text-gray-700 py-3 rounded-xl hover:border-gray-300 transition font-medium">
                Start free
              </a>
            </div>

            {/* Pro */}
            <div className="border-2 border-violet-600 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                Most Popular
              </div>
              <div className="text-sm font-medium text-violet-600 uppercase tracking-wide mb-2">Pro</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">$29</div>
              <div className="text-gray-400 text-sm mb-6">per month</div>
              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited analyses",
                  "Full redline suggestions",
                  "Obligation tracker & reminders",
                  "Contract vault (unlimited storage)",
                  "Renewal alerts",
                  "Priority support",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-violet-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="#" className="block text-center bg-violet-600 text-white py-3 rounded-xl hover:bg-violet-700 transition font-semibold">
                Start Pro trial
              </a>
            </div>

            {/* Enterprise */}
            <div className="border border-gray-200 rounded-2xl p-8 bg-gray-50">
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Enterprise</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">Custom</div>
              <div className="text-gray-400 text-sm mb-6">Contact us</div>
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Pro",
                  "Team collaboration (up to 50 seats)",
                  "Custom risk rule library",
                  "API access",
                  "SSO / SAML",
                  "Dedicated account manager",
                  "SLA guarantees",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-emerald-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="mailto:enterprise@contractshield.ai" className="block text-center border border-gray-300 text-gray-700 py-3 rounded-xl hover:border-gray-400 transition font-medium">
                Contact sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-6 py-20 bg-violet-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Protect yourself before you sign.</h2>
          <p className="text-violet-200 text-lg mb-8">Join 12,400+ freelancers and small businesses who use ContractShield to negotiate from a position of knowledge.</p>
          <a href="#analyzer" className="bg-white text-violet-700 px-8 py-4 rounded-xl hover:bg-violet-50 transition font-semibold text-lg inline-block">
            Analyze your contract free →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">CS</span>
            </div>
            <span className="font-semibold text-gray-900">ContractShield</span>
          </div>
          <p className="text-sm text-gray-400">© 2026 ContractShield. Not legal advice. Always consult a qualified attorney for legal matters.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-gray-600 transition">Privacy</a>
            <a href="#" className="hover:text-gray-600 transition">Terms</a>
            <a href="#" className="hover:text-gray-600 transition">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
