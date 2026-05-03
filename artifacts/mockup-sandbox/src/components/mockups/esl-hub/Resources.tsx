import { ExternalLink, Search, Star, Filter } from "lucide-react";
import { PageShell } from "./_shared/NavBar";

const CATEGORIES = [
  { name: "All", count: 82, active: true },
  { name: "Dictionaries", count: 8 },
  { name: "Grammar", count: 12 },
  { name: "Listening / Podcasts", count: 11 },
  { name: "Video Channels", count: 9 },
  { name: "Reading", count: 10 },
  { name: "Writing Tools", count: 7 },
  { name: "Pronunciation", count: 6 },
  { name: "Vocabulary Apps", count: 10 },
  { name: "Tests & Practice", count: 9 },
];

const RESOURCES = [
  {
    title: "Cambridge Dictionary",
    site: "dictionary.cambridge.org",
    cat: "Dictionaries",
    desc: "Definitions, IPA pronunciation, example sentences and translations.",
    level: "All levels",
    rating: 4.9,
    free: true,
  },
  {
    title: "BBC Learning English",
    site: "bbc.co.uk/learningenglish",
    cat: "Listening",
    desc: "Daily lessons, news reports, drama, and pronunciation videos.",
    level: "Intermediate+",
    rating: 4.8,
    free: true,
  },
  {
    title: "Grammarly",
    site: "grammarly.com",
    cat: "Writing Tools",
    desc: "Real-time grammar, spelling and tone suggestions.",
    level: "All levels",
    rating: 4.7,
    free: false,
  },
  {
    title: "EnglishClub Grammar",
    site: "englishclub.com/grammar",
    cat: "Grammar",
    desc: "Clear, well-organized grammar reference and exercises.",
    level: "Beginner+",
    rating: 4.6,
    free: true,
  },
  {
    title: "VOA Learning English",
    site: "learningenglish.voanews.com",
    cat: "Listening",
    desc: "Slow-spoken news in everyday language. Great for listening.",
    level: "Beginner+",
    rating: 4.7,
    free: true,
  },
  {
    title: "Anki",
    site: "ankiweb.net",
    cat: "Vocabulary Apps",
    desc: "Powerful spaced-repetition flashcard system. Build your own decks.",
    level: "All levels",
    rating: 4.8,
    free: true,
  },
  {
    title: "YouGlish",
    site: "youglish.com",
    cat: "Pronunciation",
    desc: "Hear any English word pronounced in real YouTube clips.",
    level: "All levels",
    rating: 4.7,
    free: true,
  },
  {
    title: "EngVid",
    site: "engvid.com",
    cat: "Video Channels",
    desc: "1500+ free video lessons by ESL teachers, organized by skill.",
    level: "All levels",
    rating: 4.6,
    free: true,
  },
  {
    title: "Reading A-Z",
    site: "readinga-z.com",
    cat: "Reading",
    desc: "Leveled reading texts with comprehension activities.",
    level: "Beginner+",
    rating: 4.5,
    free: false,
  },
];

export function Resources() {
  return (
    <PageShell active="resources">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
          Section 2 of 3
        </span>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Resources</h1>
        <p className="mt-1 max-w-2xl text-slate-600">
          82+ hand-picked external sites for learning English — organized into 9 categories.
        </p>
      </div>

      {/* Search + filter row */}
      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
        <div className="relative min-w-[260px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            placeholder="Search resources by name or topic…"
            className="h-10 w-full rounded-md border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-violet-500 focus:bg-white"
          />
        </div>
        <select className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700">
          <option>Any level</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
        <select className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700">
          <option>Free & paid</option>
          <option>Free only</option>
        </select>
        <button className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
          <Filter className="h-4 w-4" /> More
        </button>
      </div>

      {/* Layout: sidebar + grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* Category sidebar */}
        <aside className="rounded-lg border border-slate-200 bg-white p-3 lg:sticky lg:top-20 lg:self-start">
          <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Categories
          </div>
          <ul className="space-y-0.5">
            {CATEGORIES.map((c) => (
              <li key={c.name}>
                <a
                  href="#"
                  className={`flex items-center justify-between rounded-md px-2 py-1.5 text-sm ${
                    c.active
                      ? "bg-violet-50 font-medium text-violet-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span>{c.name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                      c.active ? "bg-violet-200 text-violet-800" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {c.count}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </aside>

        {/* Resource grid */}
        <div>
          <div className="mb-3 flex items-center justify-between text-sm text-slate-500">
            <span>
              Showing <strong className="text-slate-700">9</strong> of 82 resources
            </span>
            <select className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700">
              <option>Sort: Recommended</option>
              <option>Highest rated</option>
              <option>A → Z</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {RESOURCES.map((r) => (
              <a
                key={r.title}
                href="#"
                className="group flex flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700">
                      {r.cat}
                    </span>
                    <h3 className="mt-2 font-semibold text-slate-900 group-hover:text-blue-600">
                      {r.title}
                    </h3>
                    <div className="mt-0.5 text-xs text-slate-500">{r.site}</div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-blue-600" />
                </div>
                <p className="mt-3 text-sm text-slate-600">{r.desc}</p>
                <div className="mt-auto flex items-center justify-between pt-4 text-xs">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-600">
                    {r.level}
                  </span>
                  <span className="flex items-center gap-2 text-slate-500">
                    <span
                      className={`rounded-md px-2 py-0.5 font-medium ${
                        r.free ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {r.free ? "Free" : "Paid"}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-slate-600">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {r.rating}
                    </span>
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-6 flex justify-center gap-1">
            {[1, 2, 3, "…", 9].map((p, i) => (
              <button
                key={i}
                className={`h-8 min-w-[32px] rounded-md px-2 text-sm ${
                  p === 1
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
