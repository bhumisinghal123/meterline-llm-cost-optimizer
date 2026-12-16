import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  CircleDollarSign,
  Layers3,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: CircleDollarSign,
    title: "Reduce API spending",
    description:
      "Discover cheaper models that can handle your workload without unnecessary spending.",
  },
  {
    icon: Layers3,
    title: "Smart model recommendations",
    description:
      "Compare models across leading AI providers based on price and quality requirements.",
  },
  {
    icon: Zap,
    title: "Optimize every request",
    description:
      "Find savings through prompt caching, batch processing and intelligent model routing.",
  },
  {
    icon: ShieldCheck,
    title: "Quality comes first",
    description:
      "Make informed optimization decisions without compromising your application's needs.",
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080F1E]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400 text-slate-950">
            <Zap size={21} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            meterline<span className="text-teal-400">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          <a
            href="#features"
            className="text-sm text-slate-300 hover:text-teal-400"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-slate-300 hover:text-teal-400"
          >
            How it works
          </a>
          <a
            href="#why-meterline"
            className="text-sm text-slate-300 hover:text-teal-400"
          >
            Why Meterline
          </a>
        </div>

        <a
          href="#analyze"
          className="hidden items-center gap-2 rounded-lg bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300 md:flex"
        >
          Analyze costs <ArrowRight size={16} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="space-y-4 border-t border-white/10 px-6 py-5 md:hidden">
          <a
            onClick={() => setMenuOpen(false)}
            href="#features"
            className="block text-slate-300"
          >
            Features
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            href="#how-it-works"
            className="block text-slate-300"
          >
            How it works
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            href="#why-meterline"
            className="block text-slate-300"
          >
            Why Meterline
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            href="#analyze"
            className="block font-semibold text-teal-400"
          >
            Analyze costs <ArrowRight className="inline" size={16} />
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-24 md:pb-32 md:pt-32">
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
            <Sparkles size={15} />
            Smarter AI spending starts here
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            Stop overpaying for <span className="text-teal-400">AI APIs.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            Find the most cost-effective AI models for your workload. Optimize
            your API spending without sacrificing quality.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#analyze"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-400 px-7 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-teal-300"
            >
              Analyze my AI costs <ArrowRight size={19} />
            </a>

            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-7 py-4 font-semibold text-white transition hover:bg-white/5"
            >
              See how it works <ChevronRight size={19} />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <Check size={16} className="text-teal-400" /> Free to use
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-teal-400" /> No login required
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-teal-400" /> Instant analysis
            </span>
          </div>
        </div>

        {/* Dashboard preview */}
        <div className="relative">
          <div className="absolute -inset-5 rounded-3xl bg-teal-400/10 blur-3xl" />

          <div className="relative rounded-2xl border border-white/10 bg-[#101B2D] p-5 shadow-2xl md:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm text-slate-400">
                  Your AI spending report
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  Cost overview
                </h3>
              </div>
              <div className="rounded-lg bg-teal-400/10 p-3 text-teal-400">
                <BarChart3 size={22} />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/3 p-4">
                <p className="text-xs text-slate-400">Current monthly cost</p>
                <p className="mt-2 text-2xl font-bold text-white">$2,400</p>
              </div>
              <div className="rounded-xl border border-teal-400/20 bg-teal-400/10 p-4">
                <p className="text-xs text-teal-300">Optimized cost</p>
                <p className="mt-2 text-2xl font-bold text-teal-300">$1,440</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/3 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-300">
                  Potential monthly savings
                </p>
                <ArrowUpRight className="text-teal-400" />
              </div>
              <p className="mt-3 text-4xl font-bold text-teal-400">$960</p>
              <p className="mt-2 text-sm text-slate-400">
                Illustrative example, not a guaranteed saving.
              </p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-700">
                <div className="h-full w-[40%] rounded-full bg-teal-400" />
              </div>
              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>40% potential reduction</span>
                <span>Example</span>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-sm font-semibold text-white">
                Optimization opportunities
              </p>
              {[
                ["Model downgrade", "Lower-cost alternatives"],
                ["Prompt caching", "Reuse repeated context"],
                ["Batch processing", "Save on eligible requests"],
              ].map(([title, description]) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="rounded-lg bg-teal-400/10 p-2 text-teal-400">
                    <Check size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{title}</p>
                    <p className="text-xs text-slate-400">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section
      id="features"
      className="border-y border-white/5 bg-[#0C1627] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
            Powerful capabilities
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Everything you need to spend smarter
          </h2>
          <p className="mt-5 leading-7 text-slate-400">
            Make better decisions about your AI infrastructure with transparent
            cost insights and practical recommendations.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-[#101B2D] p-7 transition hover:-translate-y-1 hover:border-teal-400/40"
            >
              <div className="mb-6 inline-flex rounded-xl bg-teal-400/10 p-3 text-teal-400">
                <Icon size={25} />
              </div>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    [
      "01",
      "Describe your workload",
      "Tell us which AI models you use and how much traffic they handle.",
    ],
    [
      "02",
      "Analyze your spending",
      "Get a breakdown of current costs and optimization opportunities.",
    ],
    [
      "03",
      "Discover your savings",
      "Compare alternatives and receive a shareable optimization report.",
    ],
  ];

  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
            Simple process
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Optimize in three simple steps
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map(([number, title, description]) => (
            <div
              key={number}
              className="relative rounded-2xl border border-white/10 bg-[#101B2D] p-8"
            >
              <span className="text-4xl font-bold text-teal-400/40">
                {number}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="analyze" className="px-6 pb-24">
      <div className="mx-auto max-w-7xl rounded-3xl border border-teal-400/20 bg-linear-to-br from-teal-400/15 to-blue-500/10 px-6 py-16 text-center md:px-16">
        <Sparkles className="mx-auto text-teal-400" size={32} />
        <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold text-white md:text-5xl">
          Your AI bill deserves a second look.
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
          Discover where your money goes and find smarter ways to optimize your
          AI spending.
        </p>
        <button
          onClick={() =>
            alert(
              "Our workload analyzer is coming in the next development step!"
            )
          }
          className="mt-9 inline-flex items-center gap-2 rounded-xl bg-teal-400 px-8 py-4 font-semibold text-slate-950 transition hover:bg-teal-300"
        >
          Start optimizing for free <ArrowRight size={18} />
        </button>
        <p className="mt-5 text-xs text-slate-500">
          No credit card. No login. Just actionable insights.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="why-meterline" className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
        <a href="#" className="text-xl font-bold text-white">
          meterline<span className="text-teal-400">.</span>
        </a>
        <p className="text-center text-sm text-slate-500">
          Smarter AI spending. Better engineering decisions.
        </p>
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Meterline. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#080F1E]">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </main>
  );
}
