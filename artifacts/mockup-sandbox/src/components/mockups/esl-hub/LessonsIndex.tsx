import { BookOpen, ChevronRight } from "lucide-react";
import { PageShell } from "./_shared/NavBar";

const MODULES = [
  {
    n: "A",
    slug: "parts-of-speech",
    title: "Parts of Speech",
    desc: "The 8 building blocks of English grammar.",
    color: "from-blue-600 to-blue-500",
    lessons: [
      "Nouns: People, Places, Things & Ideas",
      "Pronouns: Replacing Nouns",
      "Verbs: The Action & State Words",
      "Adjectives: Describing Nouns",
      "Adverbs: How, When, Where, How Much",
      "Prepositions: Showing Relationships",
      "Conjunctions: Connecting Ideas",
      "Interjections & Determiners",
    ],
  },
  {
    n: "B",
    slug: "tenses",
    title: "Tenses",
    desc: "All 12 tenses + a master timeline overview.",
    color: "from-blue-500 to-violet-500",
    lessons: [
      "Simple Present",
      "Present Continuous",
      "Present Perfect",
      "Present Perfect Continuous",
      "Simple Past",
      "Past Continuous",
      "Past Perfect",
      "Past Perfect Continuous",
      "Simple Future (will / going to)",
      "Future Continuous",
      "Future Perfect",
      "Future Perfect Continuous",
      "Tense Overview & Timeline",
    ],
  },
  {
    n: "C",
    slug: "voice",
    title: "Voice",
    desc: "Active and passive voice across all tenses.",
    color: "from-violet-500 to-violet-400",
    lessons: ["Active Voice", "Passive Voice"],
  },
  {
    n: "D",
    slug: "narration",
    title: "Narration / Reported Speech",
    desc: "Direct vs. indirect speech with backshift rules.",
    color: "from-blue-600 to-violet-500",
    lessons: [
      "Direct vs. Indirect Speech — Statements",
      "Reported Questions",
      "Reported Commands, Requests & Exclamations",
    ],
  },
  {
    n: "E",
    slug: "conditionals",
    title: "Conditionals",
    desc: "Zero, first, second, third & mixed conditionals.",
    color: "from-violet-600 to-blue-500",
    lessons: [
      "Zero Conditional",
      "First Conditional",
      "Second Conditional",
      "Third Conditional & Mixed",
    ],
  },
  {
    n: "F",
    slug: "essential-grammar",
    title: "Essential Grammar Topics",
    desc: "The high-impact rules every learner needs.",
    color: "from-blue-700 to-violet-600",
    lessons: [
      "Subject-Verb Agreement",
      "Articles (a, an, the) Deep Dive",
      "Modal Verbs",
      "Gerunds vs. Infinitives",
      "Relative Clauses",
      "Common ESL Errors & Confusing Words",
    ],
  },
];

export function LessonsIndex() {
  return (
    <PageShell active="lessons" showLessonsDropdown>
      {/* HEADER */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
            Section 1 of 3
          </span>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Lessons</h1>
          <p className="mt-1 max-w-2xl text-slate-600">
            36 micro-lessons across 6 grammar modules. Each lesson follows a single template:
            objective → explanation → visual examples → practice exercises.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700">
            <option>All levels</option>
            <option>A1 – A2</option>
            <option>B1 – B2</option>
            <option>C1 – C2</option>
          </select>
        </div>
      </div>

      {/* PROGRESS BAR */}
      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">Your progress</span>
          <span className="text-slate-500">8 / 36 lessons completed</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-500"
            style={{ width: "22%" }}
          />
        </div>
      </div>

      {/* MODULE CARDS GRID */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {MODULES.map((m) => (
          <div
            key={m.slug}
            className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <div className={`h-1.5 w-full bg-gradient-to-r ${m.color}`} />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Module {m.n} · {m.lessons.length} lessons
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">{m.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{m.desc}</p>
                </div>
                <div
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${m.color} text-white`}
                >
                  <BookOpen className="h-5 w-5" />
                </div>
              </div>

              <ul className="mt-4 space-y-1.5">
                {m.lessons.slice(0, 6).map((l, i) => (
                  <li
                    key={l}
                    className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <span className="flex items-center gap-2">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-slate-100 text-[11px] font-medium text-slate-600">
                        {i + 1}
                      </span>
                      {l}
                    </span>
                    <ChevronRight className="h-4 w-4 text-slate-300" />
                  </li>
                ))}
                {m.lessons.length > 6 && (
                  <li className="px-2.5 py-1.5 text-xs text-slate-500">
                    + {m.lessons.length - 6} more lessons
                  </li>
                )}
              </ul>

              <button className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:gap-1.5">
                Open module <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
