import { Bookmark, Search, Volume2, RotateCw, Share2 } from "lucide-react";
import { PageShell } from "./_shared/NavBar";

type Card = {
  front: string;
  back?: string;
  example?: string;
  level: string;
  category: string;
  flipped?: boolean;
  midFlip?: boolean;
  bookmarked?: boolean;
};

const CARDS: Card[] = [
  { front: "Commute", back: "To travel between home and work regularly.", example: "She commutes to the city by train.", level: "B1", category: "Everyday Actions" },
  // Card shown mid-flip (3D rotated ~50°) to demonstrate the flip animation
  { front: "Piece of cake", back: "Something very easy to do.", example: "The test was a piece of cake!", level: "A2", category: "Food Idioms", midFlip: true, bookmarked: true },
  { front: "Bring up", back: "To mention or to raise a child.", example: "She brought up an important point.", level: "B1", category: "Phrasal Verbs" },
  { front: "affect / effect", back: "Affect = verb (influence). Effect = noun (result).", example: "Sleep affects your mood. The effect was clear.", level: "B2", category: "Confusing Words" },
  { front: "Anxious", back: "Feeling worried or nervous.", example: "He was anxious before the interview.", level: "B1", category: "Emotions" },
  { front: "Did you know?", back: "‘Set’ has the most definitions of any English word — over 430 in the OED.", level: "All", category: "Daily Facts", bookmarked: true },
  { front: "Itinerary", back: "A planned route or schedule for a journey.", example: "Our itinerary includes 3 cities.", level: "B2", category: "Travel" },
  { front: "Cost an arm and a leg", back: "To be very expensive.", example: "That car cost an arm and a leg.", level: "B1", category: "Body Idioms" },
];

const TYPES = [
  { name: "Vocabulary", count: "120+", color: "bg-blue-50 text-blue-700 border-blue-200", active: true },
  { name: "Idioms & Phrases", count: "80+", color: "bg-violet-50 text-violet-700 border-violet-200" },
  { name: "Daily Facts", count: "40+", color: "bg-amber-50 text-amber-700 border-amber-200" },
  { name: "Phrasal Verbs", count: "50+", color: "bg-green-50 text-green-700 border-green-200" },
  { name: "Confusing Word Pairs", count: "30+", color: "bg-pink-50 text-pink-700 border-pink-200" },
];

const FILTER_THEMES = ["All themes", "Everyday Actions", "Emotions", "Travel", "Work", "Body Idioms", "Food Idioms"];
const FILTER_LEVELS = ["All levels", "A1–A2", "B1–B2", "C1–C2"];

function Pill({ children, active, tone = "violet" }: { children: React.ReactNode; active?: boolean; tone?: "violet" | "blue" }) {
  const tones = {
    violet: active ? "bg-violet-500 text-white border-violet-500" : "bg-white text-slate-700 border-slate-200 hover:border-violet-400",
    blue: active ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-700 border-slate-200 hover:border-blue-400",
  };
  return (
    <button className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${tones[tone]}`}>
      {children}
    </button>
  );
}

function FlashcardItem({ card }: { card: Card }) {
  const isBack = card.flipped;
  const isMidFlip = card.midFlip;
  return (
    <div
      className="group relative aspect-[4/3]"
      style={{ perspective: "900px" }}
    >
      {/* Mid-flip indicator badge */}
      {isMidFlip && (
        <div className="absolute -top-2 left-1/2 z-20 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600 to-violet-500 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shadow">
          Flipping…
        </div>
      )}
      <div
        className={`relative h-full w-full rounded-lg border bg-white shadow-sm transition-transform duration-500 ${
          isBack || isMidFlip ? "border-violet-300 ring-2 ring-violet-200" : "border-slate-200"
        }`}
        style={
          isMidFlip
            ? {
                transform: "rotateY(55deg)",
                transformStyle: "preserve-3d",
                boxShadow: "0 20px 40px -15px rgba(139,92,246,0.45)",
              }
            : undefined
        }
      >
        {/* Bookmark */}
        <button
          className={`absolute right-2.5 top-2.5 z-10 rounded-lg p-1.5 transition ${
            card.bookmarked ? "text-violet-600" : "text-slate-300 hover:text-violet-500"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${card.bookmarked ? "fill-violet-500" : ""}`} />
        </button>

        {/* Category chip */}
        <span className="absolute left-2.5 top-2.5 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
          {card.category}
        </span>

        {/* Content */}
        <div className="flex h-full flex-col items-center justify-center px-5 text-center">
          {!isBack ? (
            <>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Front
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                {card.front}
              </div>
              <button className="mt-2 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-blue-600">
                <Volume2 className="h-3.5 w-3.5" /> listen
              </button>
            </>
          ) : (
            <>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-violet-500">
                Back
              </div>
              <div className="mt-1.5 text-sm font-medium text-slate-900">{card.back}</div>
              {card.example && (
                <div className="mt-2 text-xs italic text-slate-500">“{card.example}”</div>
              )}
              <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-400">
                <Share2 className="h-3 w-3" /> share
              </div>
            </>
          )}
        </div>

        {/* Level + flip */}
        <div className="absolute bottom-2.5 left-2.5 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
          {card.level}
        </div>
        <button className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100">
          <RotateCw className="h-3 w-3" /> Flip
        </button>
      </div>
    </div>
  );
}

export function Learn() {
  return (
    <PageShell active="learn" showLearnDropdown>
      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
          Section 3 of 3
        </span>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
          Learn — Flashcards
        </h1>
        <p className="mt-1 max-w-2xl text-slate-600">
          320+ flashcards across 5 types. Tap any card to flip and reveal the meaning, example, and
          level. Bookmark cards to review later.
        </p>
      </div>

      {/* Type selector */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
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

      {/* FILTER BAR */}
      <div className="mt-6 space-y-3 rounded-lg border border-slate-200 bg-white p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            placeholder="Search vocabulary cards…"
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none focus:border-violet-500 focus:bg-white"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Theme
            </div>
            <div className="flex flex-wrap gap-2">
              {FILTER_THEMES.map((th, i) => (
                <Pill key={th} tone="violet" active={i === 0}>
                  {th}
                </Pill>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Level
            </div>
            <div className="flex flex-wrap gap-2">
              {FILTER_LEVELS.map((l, i) => (
                <Pill key={l} tone="blue" active={i === 0}>
                  {l}
                </Pill>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Count + view */}
      <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
        <span>
          Showing <strong className="text-slate-700">8</strong> of 120 vocabulary cards
        </span>
        <button className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700 hover:bg-violet-100">
          <Bookmark className="h-3.5 w-3.5" /> Bookmarked (2)
        </button>
      </div>

      {/* FLASHCARD GRID — responsive 2 / 3 / 4 col */}
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {CARDS.map((c, i) => (
          <FlashcardItem key={i} card={c} />
        ))}
      </div>

      {/* Load more */}
      <div className="mt-8 flex justify-center">
        <button className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:border-violet-400 hover:text-violet-600">
          Load more cards
        </button>
      </div>
    </PageShell>
  );
}
