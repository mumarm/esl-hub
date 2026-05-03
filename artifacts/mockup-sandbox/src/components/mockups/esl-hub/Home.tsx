import {
  ArrowRight,
  BookOpen,
  Globe,
  Layers,
  Sparkles,
  GraduationCap,
  Library,
  Search,
} from "lucide-react";
import { PageShell } from "./_shared/NavBar";

const SECTIONS = [
  {
    icon: GraduationCap,
    title: "Lessons",
    desc: "36 micro-lessons covering Parts of Speech, Tenses, Voice, Narration, Conditionals & Essential Grammar.",
    stat: "6 modules · 36 lessons",
    accent: "from-blue-600 to-blue-500",
    chip: "bg-blue-50 text-blue-700",
  },
  {
    icon: Library,
    title: "Resources",
    desc: "82+ hand-picked external sites — dictionaries, grammar references, podcasts, games & test prep.",
    stat: "9 categories · 82+ links",
    accent: "from-violet-500 to-violet-400",
    chip: "bg-violet-50 text-violet-700",
  },
  {
    icon: Layers,
    title: "Learn (Flashcards)",
    desc: "320+ flashcards: Vocabulary, Idioms, Daily Facts, Phrasal Verbs & Confusing Word Pairs.",
    stat: "5 types · 320+ cards",
    accent: "from-blue-600 to-violet-500",
    chip: "bg-slate-100 text-slate-700",
  },
];

const FEATURES = [
  { icon: Sparkles, title: "Modular & Free", desc: "Open content, no login required." },
  { icon: BookOpen, title: "Self-paced", desc: "Jump into any module — no fixed sequence." },
  { icon: Globe, title: "Real-world English", desc: "Built around situations you actually use." },
];

export function Home() {
  return (
    <PageShell active="home" showLessonsDropdown showLearnDropdown>
      {/* HERO */}
      <section className="rounded-lg border border-slate-200 bg-white p-10 shadow-sm">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            <Sparkles className="h-3.5 w-3.5" /> Free English learning, all in one place
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Master English with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-500 bg-clip-text text-transparent">
              lessons, resources & flashcards
            </span>
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            A modular ESL hub: 36 micro-lessons, 82+ curated resources, and 320+ flashcards — all
            organized so you can learn the way you want.
          </p>

          {/* GLOBAL SEARCH BAR (hero) */}
          <div className="mx-auto mt-7 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                placeholder="Search lessons, resources, flashcards…"
                className="h-12 w-full rounded-lg border border-slate-200 bg-slate-50 pl-11 pr-32 text-sm shadow-sm outline-none focus:border-blue-500 focus:bg-white"
              />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                Search
              </button>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5 text-[11px] text-slate-500">
              <span>Try:</span>
              {["present perfect", "phrasal verbs", "IELTS", "idioms"].map((q) => (
                <button
                  key={q}
                  className="rounded-full border border-slate-200 bg-white px-2 py-0.5 hover:border-blue-500 hover:text-blue-600"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 SECTION CARDS */}
      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Explore the hub
        </h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {SECTIONS.map((s) => (
            <a
              key={s.title}
              href="#"
              className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br ${s.accent} text-white`}
              >
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{s.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${s.chip}`}>
                  {s.stat}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 group-hover:gap-1.5">
                  Open <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="mt-12 grid gap-6 rounded-lg border border-slate-200 bg-white p-6 sm:grid-cols-3 sm:p-8">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex items-start gap-3">
            <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
              <f.icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">{f.title}</div>
              <div className="text-sm text-slate-600">{f.desc}</div>
            </div>
          </div>
        ))}
      </section>

      {/* PROOF / STATS */}
      <section className="mt-12 grid gap-4 rounded-lg bg-gradient-to-br from-blue-600 to-violet-500 p-8 text-white sm:grid-cols-3">
        {[
          ["36", "Micro-lessons"],
          ["82+", "Curated resources"],
          ["320+", "Flashcards"],
        ].map(([n, l]) => (
          <div key={l} className="text-center">
            <div className="text-4xl font-semibold">{n}</div>
            <div className="mt-1 text-sm opacity-90">{l}</div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
