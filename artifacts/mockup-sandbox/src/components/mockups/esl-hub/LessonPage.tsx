import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  PlayCircle,
  Volume2,
} from "lucide-react";
import { PageShell } from "./_shared/NavBar";

const VOCAB = [
  { word: "Hello", ipa: "/həˈloʊ/", meaning: "A greeting." },
  { word: "Nice to meet you", ipa: "/naɪs tə miːt juː/", meaning: "Polite phrase when meeting." },
  { word: "How are you?", ipa: "/haʊ ɑːr juː/", meaning: "Asking about wellbeing." },
  { word: "I'm from…", ipa: "/aɪm frəm/", meaning: "Stating your origin." },
];

const SIDE_LESSONS = [
  { n: 1, t: "Hello & Goodbye", done: true },
  { n: 2, t: "Introducing Yourself", current: true },
  { n: 3, t: "Asking Names & Origins" },
  { n: 4, t: "Polite Small Talk" },
  { n: 5, t: "Formal vs Informal" },
  { n: 6, t: "Practice Dialogues" },
];

export function LessonPage() {
  return (
    <PageShell active="lessons">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-slate-500">
        <a href="#" className="hover:text-blue-600">Lessons</a>
        <span>/</span>
        <a href="#" className="hover:text-blue-600">Module 1: Greetings</a>
        <span>/</span>
        <span className="font-medium text-slate-700">Introducing Yourself</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        {/* MAIN */}
        <article>
          {/* Title block */}
          <header className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
              <span>Module 1 · Lesson 2</span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock className="h-3.5 w-3.5" /> 5 min read
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Introducing Yourself
            </h1>
            <p className="mt-2 text-slate-600">
              Learn how to introduce yourself naturally in English — name, origin, and a friendly
              follow-up question.
            </p>
          </header>

          {/* Video / media block */}
          <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
            <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-blue-900">
              <button className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-blue-600 shadow-lg transition hover:scale-105">
                <PlayCircle className="h-10 w-10" />
              </button>
              <span className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-0.5 text-xs font-medium text-white">
                3:42 · Watch the lesson
              </span>
            </div>
          </div>

          {/* Reading content */}
          <section className="prose mt-6 max-w-none rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
            <p className="mt-2 text-slate-700">
              When meeting someone new, English speakers usually share three things: their name,
              where they're from, and what they do. Then they ask the same back.
            </p>

            <h3 className="mt-5 text-base font-semibold text-slate-900">Example dialogue</h3>
            <div className="mt-2 space-y-2 rounded-md bg-slate-50 p-4 text-sm">
              <p>
                <strong className="text-blue-600">A:</strong> Hi, I'm Mia. Nice to meet you.
              </p>
              <p>
                <strong className="text-violet-600">B:</strong> Nice to meet you too! I'm Jordan.
                Where are you from?
              </p>
              <p>
                <strong className="text-blue-600">A:</strong> I'm from Spain. And you?
              </p>
            </div>
          </section>

          {/* Vocabulary */}
          <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Key vocabulary</h2>
            <ul className="mt-3 divide-y divide-slate-100">
              {VOCAB.map((v) => (
                <li key={v.word} className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium text-slate-900">{v.word}</div>
                    <div className="text-xs text-slate-500">{v.ipa}</div>
                  </div>
                  <div className="hidden flex-1 px-6 text-sm text-slate-600 sm:block">
                    {v.meaning}
                  </div>
                  <button className="rounded-md p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                    <Volume2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Quick check */}
          <section className="mt-6 rounded-lg border border-violet-200 bg-violet-50/50 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Quick check</h2>
            <p className="mt-1 text-sm text-slate-600">
              Which phrase is the most polite first reply when meeting someone?
            </p>
            <div className="mt-3 grid gap-2">
              {["Hey.", "Nice to meet you!", "What do you want?"].map((opt, i) => (
                <button
                  key={opt}
                  className={`rounded-md border px-3 py-2 text-left text-sm ${
                    i === 1
                      ? "border-blue-500 bg-white text-blue-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </section>

          {/* Footer nav */}
          <div className="mt-8 flex items-center justify-between">
            <button className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <ArrowLeft className="h-4 w-4" /> Previous
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Mark complete & continue <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>

        {/* SIDEBAR */}
        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Module 1 · Greetings
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-blue-600 to-violet-500" />
            </div>
            <div className="mt-1.5 text-xs text-slate-500">2 of 6 lessons</div>

            <ul className="mt-4 space-y-1">
              {SIDE_LESSONS.map((l) => (
                <li key={l.n}>
                  <a
                    href="#"
                    className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm ${
                      l.current
                        ? "bg-blue-50 font-medium text-blue-700"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {l.done ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <span
                        className={`grid h-4 w-4 place-items-center rounded-full text-[10px] ${
                          l.current ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {l.n}
                      </span>
                    )}
                    {l.t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-sm font-semibold text-slate-900">Practice this lesson</div>
            <p className="mt-1 text-xs text-slate-500">
              Reinforce with related flashcards in the Learn section.
            </p>
            <button className="mt-3 w-full rounded-md bg-violet-500 px-3 py-2 text-sm font-medium text-white hover:bg-violet-600">
              Open flashcards
            </button>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
