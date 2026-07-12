import React, { useMemo, useState } from "react";
import { PageShell } from "../components/layout/PageShell";
import { GlobalSearch } from "../components/ui/GlobalSearch";
import { ArrowRight, BookOpen, Globe, Layers, Sparkles, GraduationCap, Library, Lightbulb, Shuffle } from "lucide-react";
import { Link } from "react-router-dom";
import { FLASHCARDS } from "../data/learn";

const FACT_CARDS = FLASHCARDS.filter((c) => c.section === "facts");

const SECTIONS = [
  {
    icon: GraduationCap,
    title: "Lessons",
    desc: "36 micro-lessons covering Parts of Speech, Tenses, Voice, Narration, Conditionals & Essential Grammar.",
    stat: "6 modules · 36 lessons",
    accent: "from-blue-600 to-blue-500",
    chip: "bg-blue-50 text-blue-700",
    link: "/lessons"
  },
  {
    icon: Library,
    title: "Resources",
    desc: "82+ hand-picked external sites — dictionaries, grammar references, podcasts, games & test prep.",
    stat: "9 categories · 82+ links",
    accent: "from-violet-500 to-violet-400",
    chip: "bg-violet-50 text-violet-700",
    link: "/resources"
  },
  {
    icon: Layers,
    title: "Learn (Flashcards)",
    desc: "320+ flashcards: Vocabulary, Idioms, Daily Facts, Phrasal Verbs & Confusing Word Pairs.",
    stat: "5 types · 320+ cards",
    accent: "from-blue-600 to-violet-500",
    chip: "bg-slate-100 text-slate-700",
    link: "/learn"
  },
];

const FEATURES = [
  { icon: Sparkles, title: "Modular & Free", desc: "Open content, no login required." },
  { icon: BookOpen, title: "Self-paced", desc: "Jump into any module — no fixed sequence." },
  { icon: Globe, title: "Real-world English", desc: "Built around situations you actually use." },
];

export default function Home() {
  const initialFact = useMemo(
    () => FACT_CARDS[Math.floor(Math.random() * Math.max(FACT_CARDS.length, 1))],
    [],
  );
  const [fact, setFact] = useState(initialFact);

  const shuffleFact = () => {
    if (FACT_CARDS.length < 2) return;
    let next = fact;
    while (next.id === fact.id) {
      next = FACT_CARDS[Math.floor(Math.random() * FACT_CARDS.length)];
    }
    setFact(next);
  };

  return (
    <PageShell active="home">
      {/* HERO */}
      <section className="rounded-lg border border-slate-200 bg-white p-10 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Free English learning, all in one place
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl text-balance">
            Master English with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-500 bg-clip-text text-transparent">
              lessons, resources &amp; flashcards
            </span>
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            A modular ESL hub: 36 micro-lessons, 82+ curated resources, and 320+ flashcards — all
            organized so you can learn the way you want.
          </p>

          <div className="mx-auto mt-7 max-w-xl">
            <GlobalSearch />
            <div className="mt-2 flex flex-wrap justify-center gap-1.5 text-[11px] text-slate-500">
              <span>Try:</span>
              {[
                { label: "present perfect", to: "/lessons" },
                { label: "phrasal verbs", to: "/learn/phrasal-verbs" },
                { label: "IELTS", to: "/resources?q=IELTS" },
                { label: "idioms", to: "/learn/idioms" },
              ].map((q) => (
                <Link
                  key={q.label}
                  to={q.to}
                  className="rounded-full border border-slate-200 bg-white px-2 py-0.5 hover:border-blue-500 hover:text-blue-600 transition-colors"
                >
                  {q.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 SECTION CARDS */}
      <section className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Explore the hub
        </h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {SECTIONS.map((s) => (
            <Link
              key={s.title}
              to={s.link}
              className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-blue-200"
            >
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br ${s.accent} text-white`}>
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{s.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${s.chip}`}>
                  {s.stat}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 group-hover:gap-1.5 transition-all">
                  Open <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* DID YOU KNOW? FACTS TEASER */}
      {fact && (
        <section className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700">
              <Lightbulb className="h-4 w-4" aria-hidden="true" /> Did you know?
            </div>
            <p className="mt-3 text-lg leading-relaxed text-slate-800">{fact.back}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={shuffleFact}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-sm font-medium text-amber-700 hover:bg-amber-100 transition-colors"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" /> Show another
              </button>
              <Link
                to="/learn/facts"
                className="inline-flex items-center gap-1 text-sm font-medium text-amber-700 hover:text-amber-900"
              >
                See all {FACT_CARDS.length} facts <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* FEATURE STRIP */}
      <section className="mt-12 grid gap-6 rounded-lg border border-slate-200 bg-white p-6 sm:grid-cols-3 sm:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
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

      {/* STATS */}
      <section className="mt-12 grid gap-4 rounded-lg bg-gradient-to-br from-blue-600 to-violet-500 p-8 text-white sm:grid-cols-3 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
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
