import { BookOpen, Clock, ChevronRight, Filter } from "lucide-react";
import { PageShell } from "./_shared/NavBar";

const MODULES = [
  {
    n: 1,
    title: "Greetings & Introductions",
    desc: "Say hello, introduce yourself, and meet new people with confidence.",
    color: "from-blue-600 to-blue-500",
    lessons: [
      "Hello & Goodbye",
      "Introducing Yourself",
      "Asking Names & Origins",
      "Polite Small Talk",
      "Formal vs Informal",
      "Practice Dialogues",
    ],
  },
  {
    n: 2,
    title: "Daily Routines",
    desc: "Talk about your day, time, and habits.",
    color: "from-blue-500 to-violet-500",
    lessons: [
      "Telling the Time",
      "Morning Routines",
      "At Work / At School",
      "Evening Activities",
      "Frequency Adverbs",
      "Routine Practice",
    ],
  },
  {
    n: 3,
    title: "Food & Dining",
    desc: "Order, recommend, and chat about food.",
    color: "from-violet-500 to-violet-400",
    lessons: [
      "Foods & Drinks",
      "At a Restaurant",
      "Likes & Dislikes",
      "Cooking Verbs",
      "Cultural Foods",
      "Menu Practice",
    ],
  },
  {
    n: 4,
    title: "Travel & Directions",
    desc: "Get around, ask for help, and book a trip.",
    color: "from-blue-600 to-violet-500",
    lessons: [
      "Asking Directions",
      "Public Transport",
      "At the Airport",
      "Hotels & Bookings",
      "Tourist Phrases",
      "Travel Stories",
    ],
  },
  {
    n: 5,
    title: "Work & Career",
    desc: "Workplace English, meetings, and emails.",
    color: "from-violet-600 to-blue-500",
    lessons: [
      "Job Titles & Departments",
      "Meeting English",
      "Writing Emails",
      "Phone Calls",
      "Job Interviews",
      "Office Small Talk",
    ],
  },
  {
    n: 6,
    title: "Culture & Idioms",
    desc: "Sound natural with common idioms and culture cues.",
    color: "from-blue-700 to-violet-600",
    lessons: [
      "Common Idioms",
      "Phrasal Verbs",
      "British vs American",
      "Slang & Informal",
      "Cultural Etiquette",
      "Idiom Practice",
    ],
  },
];

export function LessonsIndex() {
  return (
    <PageShell active="lessons">
      {/* HEADER */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
            Section 1 of 3
          </span>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Lessons</h1>
          <p className="mt-1 max-w-2xl text-slate-600">
            36 micro-lessons across 6 modules. Pick a module to start — each lesson takes about 5
            minutes.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <Filter className="h-4 w-4" /> Filter
          </button>
          <select className="h-9 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700">
            <option>All levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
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
            key={m.n}
            className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            {/* Color band */}
            <div className={`h-1.5 w-full bg-gradient-to-r ${m.color}`} />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Module {m.n}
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

              {/* Lessons list */}
              <ul className="mt-4 space-y-1.5">
                {m.lessons.map((l, i) => (
                  <li
                    key={l}
                    className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <span className="flex items-center gap-2">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-slate-100 text-[11px] font-medium text-slate-600">
                        {i + 1}
                      </span>
                      {l}
                    </span>
                    <span className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> 5m
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-300" />
                    </span>
                  </li>
                ))}
              </ul>

              <button className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:gap-1.5">
                Start module <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
