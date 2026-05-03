import { ExternalLink, Search, ImageIcon } from "lucide-react";
import { PageShell } from "./_shared/NavBar";

const CATEGORIES = [
  "All",
  "Dictionaries",
  "Idioms & Phrases",
  "Grammar",
  "Listening & Pronunciation",
  "Reading & Vocabulary",
  "Writing Tools",
  "Teacher Resources",
  "Interactive & Games",
  "Test Prep",
];

const LEVELS = ["All levels", "A1–A2", "B1–B2", "C1–C2"];

const TYPES = ["All types", "Website", "App", "Podcast", "Video", "Worksheet"];

const RESOURCES = [
  {
    title: "Cambridge Dictionary",
    provider: "Cambridge University Press",
    site: "dictionary.cambridge.org",
    cat: "Dictionaries",
    type: "Website",
    desc: "Comprehensive dictionary with pronunciation, grammar info, and CEFR levels.",
    levels: ["All levels"],
    free: true,
  },
  {
    title: "Oxford Learner's Dictionary",
    provider: "Oxford University Press",
    site: "oxfordlearnersdictionaries.com",
    cat: "Dictionaries",
    type: "Website",
    desc: "Designed for ESL — CEFR levels, collocations, example sentences.",
    levels: ["All levels"],
    free: true,
  },
  {
    title: "BBC Learning English",
    provider: "BBC",
    site: "bbc.co.uk/learningenglish",
    cat: "Listening & Pronunciation",
    type: "Website",
    desc: "News-based lessons, pronunciation videos, and grammar drama.",
    levels: ["B1–B2"],
    free: true,
  },
  {
    title: "Perfect English Grammar",
    provider: "Seonaid Beckwith",
    site: "perfect-english-grammar.com",
    cat: "Grammar",
    type: "Website",
    desc: "Clear tense charts, exercises, and downloadable PDFs.",
    levels: ["A1–A2", "B1–B2"],
    free: true,
  },
  {
    title: "VOA Learning English",
    provider: "Voice of America",
    site: "learningenglish.voanews.com",
    cat: "Listening & Pronunciation",
    type: "Podcast",
    desc: "Slow-spoken news in everyday vocabulary. Great for listening.",
    levels: ["A1–A2"],
    free: true,
  },
  {
    title: "Quizlet",
    provider: "Quizlet",
    site: "quizlet.com",
    cat: "Interactive & Games",
    type: "App",
    desc: "Flashcard sets, learn mode, and a huge community deck library.",
    levels: ["All levels"],
    free: true,
  },
  {
    title: "YouGlish",
    provider: "YouGlish",
    site: "youglish.com",
    cat: "Listening & Pronunciation",
    type: "Website",
    desc: "Hear any English word pronounced in real YouTube clips.",
    levels: ["All levels"],
    free: true,
  },
  {
    title: "News in Levels",
    provider: "News in Levels",
    site: "newsinlevels.com",
    cat: "Reading & Vocabulary",
    type: "Website",
    desc: "Same news story rewritten at three difficulty levels.",
    levels: ["A1–A2", "B1–B2"],
    free: true,
  },
  {
    title: "IELTS Liz",
    provider: "Elizabeth Ferguson",
    site: "ieltsliz.com",
    cat: "Test Prep",
    type: "Website",
    desc: "Free IELTS tips, lessons, and practice tests by an ex-examiner.",
    levels: ["B1–B2", "C1–C2"],
    free: true,
  },
];

function Pill({
  children,
  active,
  tone = "blue",
}: {
  children: React.ReactNode;
  active?: boolean;
  tone?: "blue" | "violet" | "slate";
}) {
  const tones = {
    blue: active ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-600",
    violet: active ? "bg-violet-500 text-white border-violet-500" : "bg-white text-slate-700 border-slate-200 hover:border-violet-400 hover:text-violet-600",
    slate: active ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:border-slate-400",
  };
  return (
    <button
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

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
          Filter by category, level and type.
        </p>
      </div>

      {/* Search */}
      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Search 82+ resources by name, provider or topic…"
          className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm shadow-sm outline-none focus:border-blue-500"
        />
      </div>

      {/* FILTER BAR — pills for category, level, type */}
      <div className="mt-5 space-y-3 rounded-lg border border-slate-200 bg-white p-4">
        <div>
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Category
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c, i) => (
              <Pill key={c} tone="violet" active={i === 0}>
                {c}
              </Pill>
            ))}
          </div>
        </div>

        <div className="grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">
          <div>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Level
            </div>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((l, i) => (
                <Pill key={l} tone="blue" active={i === 0}>
                  {l}
                </Pill>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Type
            </div>
            <div className="flex flex-wrap gap-2">
              {TYPES.map((t, i) => (
                <Pill key={t} tone="slate" active={i === 0}>
                  {t}
                </Pill>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Result count */}
      <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
        <span>
          Showing <strong className="text-slate-700">9</strong> of 82 resources
        </span>
        <select className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700">
          <option>Sort: Featured</option>
          <option>A → Z</option>
          <option>Recently added</option>
        </select>
      </div>

      {/* RESOURCE CARD GRID — Name · Thumbnail · Category · Level · Type · Description · Link */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {RESOURCES.map((r) => (
          <a
            key={r.title}
            href="#"
            className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {/* Thumbnail placeholder */}
            <div className="relative flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400">
              <ImageIcon className="h-8 w-8" />
              <span className="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                {r.site}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
                    {r.title}
                  </h3>
                  <div className="mt-0.5 text-xs text-slate-500">{r.provider}</div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-blue-600" />
              </div>

              <p className="mt-3 line-clamp-2 text-sm text-slate-600">{r.desc}</p>

              {/* Tag row: category · level · type */}
              <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4 text-[11px]">
                <span className="rounded-full bg-violet-50 px-2 py-0.5 font-medium text-violet-700">
                  {r.cat}
                </span>
                {r.levels.map((l) => (
                  <span
                    key={l}
                    className="rounded-full bg-blue-50 px-2 py-0.5 font-medium text-blue-700"
                  >
                    {l}
                  </span>
                ))}
                <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                  {r.type}
                </span>
                <span
                  className={`ml-auto rounded-full px-2 py-0.5 font-medium ${
                    r.free ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {r.free ? "Free" : "Paid"}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-8 flex justify-center gap-1">
        {[1, 2, 3, "…", 9].map((p, i) => (
          <button
            key={i}
            className={`h-8 min-w-[32px] rounded-lg px-2 text-sm ${
              p === 1
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </PageShell>
  );
}
