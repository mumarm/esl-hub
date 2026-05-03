import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Volume2,
  Shuffle,
  Settings,
  Check,
  X,
} from "lucide-react";
import { PageShell } from "./_shared/NavBar";

const TYPES = [
  { name: "Vocabulary", count: 120, color: "bg-blue-50 text-blue-700 border-blue-200", active: true },
  { name: "Phrasal Verbs", count: 60, color: "bg-violet-50 text-violet-700 border-violet-200" },
  { name: "Idioms", count: 50, color: "bg-amber-50 text-amber-700 border-amber-200" },
  { name: "Grammar Rules", count: 50, color: "bg-green-50 text-green-700 border-green-200" },
  { name: "Pronunciation", count: 40, color: "bg-pink-50 text-pink-700 border-pink-200" },
];

export function Learn() {
  return (
    <PageShell active="learn">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
          Section 3 of 3
        </span>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
          Learn — Flashcards
        </h1>
        <p className="mt-1 max-w-2xl text-slate-600">
          320+ flashcards across 5 types. Pick a deck and review with spaced repetition.
        </p>
      </div>

      {/* Type selector */}
      <div className="mt-6 grid gap-3 sm:grid-cols-5">
        {TYPES.map((t) => (
          <button
            key={t.name}
            className={`rounded-lg border bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
              t.active ? "border-violet-500 ring-2 ring-violet-200" : "border-slate-200"
            }`}
          >
            <span className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium ${t.color}`}>
              {t.count} cards
            </span>
            <div className="mt-2 text-sm font-semibold text-slate-900">{t.name}</div>
          </button>
        ))}
      </div>

      {/* Main study area */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Flashcard */}
        <div>
          {/* Stats bar */}
          <div className="mb-4 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm">
            <div className="flex items-center gap-4">
              <span className="font-medium text-slate-700">Vocabulary</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-600">
                Card <strong className="text-slate-900">7</strong> of 120
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100">
                <Shuffle className="h-4 w-4" />
              </button>
              <button className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-500"
              style={{ width: "6%" }}
            />
          </div>

          {/* Card */}
          <div className="relative mx-auto aspect-[4/3] max-w-2xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700">
              Vocabulary
            </div>
            <div className="flex h-full flex-col items-center justify-center px-8 text-center">
              <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Front
              </div>
              <div className="mt-2 text-5xl font-semibold tracking-tight text-slate-900">
                Serendipity
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <span>/ˌsɛrənˈdɪpɪti/</span>
                <button className="rounded-md p-1 text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-6 text-xs text-slate-400">Tap card to flip</div>
            </div>
            <button className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700">
              <RotateCw className="h-3.5 w-3.5" /> Flip
            </button>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100">
              <X className="h-4 w-4" /> Don't know
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
              <Check className="h-4 w-4" /> Got it
            </button>
            <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Sidebar: session stats */}
        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-sm font-semibold text-slate-900">This session</div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                ["7", "Seen", "text-slate-900"],
                ["5", "Got it", "text-green-600"],
                ["2", "Review", "text-rose-600"],
              ].map(([n, l, c]) => (
                <div key={l} className="rounded-md bg-slate-50 p-3">
                  <div className={`text-2xl font-semibold ${c}`}>{n}</div>
                  <div className="text-[11px] uppercase tracking-wide text-slate-500">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-sm font-semibold text-slate-900">Study mode</div>
            <div className="mt-3 space-y-2 text-sm">
              {["Front → Back", "Back → Front", "Mixed", "Spaced repetition"].map((m, i) => (
                <label
                  key={m}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-slate-50"
                >
                  <input
                    type="radio"
                    name="mode"
                    defaultChecked={i === 0}
                    className="accent-violet-500"
                  />
                  <span className="text-slate-700">{m}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-violet-200 bg-gradient-to-br from-violet-500 to-blue-600 p-5 text-white">
            <div className="text-sm font-semibold">Daily streak</div>
            <div className="mt-1 text-3xl font-semibold">7 days 🔥</div>
            <div className="mt-1 text-xs opacity-90">Keep going! 13 cards left today.</div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
