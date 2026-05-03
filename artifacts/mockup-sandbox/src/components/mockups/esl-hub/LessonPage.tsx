import { ArrowLeft, ArrowRight, CheckCircle2, Target, Lightbulb } from "lucide-react";
import { PageShell } from "./_shared/NavBar";

// VisualSentence tokens — each color-coded by part of speech
const SENTENCE_TOKENS = [
  { word: "She", pos: "Pronoun", color: "bg-violet-500" },
  { word: "teaches", pos: "Verb", color: "bg-red-500" },
  { word: "English", pos: "Noun", color: "bg-blue-500" },
  { word: "every day", pos: "Adverb", color: "bg-amber-500" },
];

const POS_LEGEND = [
  { name: "Pronoun", color: "bg-violet-500" },
  { name: "Verb", color: "bg-red-500" },
  { name: "Noun", color: "bg-blue-500" },
  { name: "Adverb", color: "bg-amber-500" },
];

const EXERCISES = [
  {
    q: "She ___ to school every morning.",
    options: ["go", "goes", "going", "gone"],
    answer: 1,
  },
  {
    q: "Water ___ at 100°C.",
    options: ["boil", "boils", "is boiling", "boiled"],
    answer: 1,
  },
  {
    q: "Choose the signal word for simple present:",
    options: ["yesterday", "right now", "every day", "tomorrow"],
    answer: 2,
  },
];

const SIDE_LESSONS = [
  { n: 1, t: "Simple Present", current: true },
  { n: 2, t: "Present Continuous" },
  { n: 3, t: "Present Perfect" },
  { n: 4, t: "Present Perfect Continuous" },
  { n: 5, t: "Simple Past" },
  { n: 6, t: "Past Continuous" },
  { n: 7, t: "Past Perfect" },
  { n: 8, t: "Past Perfect Continuous" },
  { n: 9, t: "Simple Future" },
  { n: 10, t: "Future Continuous" },
  { n: 11, t: "Future Perfect" },
  { n: 12, t: "Future Perfect Continuous" },
  { n: 13, t: "Tense Overview & Timeline" },
];

export function LessonPage() {
  return (
    <PageShell active="lessons">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-slate-500">
        <a href="#" className="hover:text-blue-600">Lessons</a>
        <span>/</span>
        <a href="#" className="hover:text-blue-600">Tenses</a>
        <span>/</span>
        <span className="font-medium text-slate-700">Simple Present Tense</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        {/* MAIN */}
        <article>
          {/* Title block */}
          <header className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Module B · Lesson 9 · Level A1–A2
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Simple Present Tense
            </h1>
            <p className="mt-2 text-slate-600">
              Use the simple present for habits, facts, routines, and general truths.
            </p>
            <div className="mt-3 inline-block rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-700">
              Subject + V1 (s/es for he/she/it)
            </div>
          </header>

          {/* OBJECTIVE BOX */}
          <section className="mt-6 rounded-lg border border-blue-200 bg-blue-50/60 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
              <Target className="h-4 w-4" /> Lesson Objectives
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {[
                "Understand when to use simple present",
                "Form affirmative, negative & question sentences",
                "Identify common signal words",
              ].map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  {o}
                </li>
              ))}
            </ul>
          </section>

          {/* EXPLANATION BLOCKS */}
          <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">When do we use it?</h2>
            <p className="mt-2 text-sm text-slate-700">
              Simple present is used for facts that don't change, habits and routines, and to
              describe schedules and timetables.
            </p>

            <h3 className="mt-5 text-sm font-semibold text-slate-900">Signal words</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["always", "usually", "often", "sometimes", "never", "every day", "on Mondays"].map(
                (w) => (
                  <span
                    key={w}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs text-slate-700"
                  >
                    {w}
                  </span>
                ),
              )}
            </div>
          </section>

          {/* VISUAL SENTENCE — color-coded POS chips */}
          <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Lightbulb className="h-4 w-4 text-amber-500" /> Visual Example
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Each word is color-coded by part of speech. Hover to see the label.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {SENTENCE_TOKENS.map((t) => (
                <div key={t.word} className="group relative">
                  <span
                    className={`inline-flex items-center rounded-lg px-3 py-2 text-base font-medium text-white shadow-sm ${t.color}`}
                  >
                    {t.word}
                  </span>
                  <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100">
                    {t.pos}
                  </span>
                </div>
              ))}
              <span className="text-2xl text-slate-400">.</span>
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-3">
              {POS_LEGEND.map((p) => (
                <div key={p.name} className="flex items-center gap-1.5 text-xs text-slate-600">
                  <span className={`h-3 w-3 rounded ${p.color}`} />
                  {p.name}
                </div>
              ))}
            </div>
          </section>

          {/* EXERCISE BLOCK — MCQ radio */}
          <section className="mt-6 rounded-lg border border-violet-200 bg-violet-50/40 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Practice (3 questions)</h2>
              <span className="text-xs text-slate-500">Q1 of 3</span>
            </div>

            {EXERCISES.slice(0, 1).map((ex, ei) => (
              <div key={ei} className="mt-3 rounded-lg border border-slate-200 bg-white p-5">
                <div className="text-sm font-medium text-slate-900">{ex.q}</div>
                <div className="mt-3 grid gap-2">
                  {ex.options.map((opt, oi) => (
                    <label
                      key={opt}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:border-blue-400 hover:bg-blue-50/40"
                    >
                      <input
                        type="radio"
                        name={`q${ei}`}
                        defaultChecked={oi === ex.answer}
                        className="accent-blue-600"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                    Submit
                  </button>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className={`h-1.5 w-6 rounded-full ${
                          i === 0 ? "bg-blue-600" : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* RELATED RESOURCES */}
          <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Related resources
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {["British Council Grammar", "ego4u Tenses", "Perfect English Grammar"].map((r) => (
                <li key={r}>
                  <a
                    href="#"
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:border-blue-400 hover:text-blue-600"
                  >
                    {r}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Footer nav */}
          <div className="mt-8 flex items-center justify-between">
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <ArrowLeft className="h-4 w-4" /> Previous
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Mark complete & continue <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>

        {/* SIDEBAR */}
        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Module B · Tenses
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[8%] rounded-full bg-gradient-to-r from-blue-600 to-violet-500" />
            </div>
            <div className="mt-1.5 text-xs text-slate-500">1 of 13 lessons</div>

            <ul className="mt-4 space-y-1">
              {SIDE_LESSONS.map((l) => (
                <li key={l.n}>
                  <a
                    href="#"
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm ${
                      l.current
                        ? "bg-blue-50 font-medium text-blue-700"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`grid h-4 w-4 place-items-center rounded-full text-[10px] ${
                        l.current ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {l.n}
                    </span>
                    {l.t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
