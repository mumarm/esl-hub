import { ChevronDown, Search, Menu } from "lucide-react";

const LESSON_MODULES = [
  { name: "Parts of Speech", count: 8 },
  { name: "Tenses", count: 13 },
  { name: "Voice", count: 2 },
  { name: "Narration / Reported Speech", count: 3 },
  { name: "Conditionals", count: 4 },
  { name: "Essential Grammar Topics", count: 6 },
];

const LEARN_TYPES = [
  { name: "Vocabulary", count: "120+" },
  { name: "Idioms & Phrases", count: "80+" },
  { name: "Daily Facts", count: "40+" },
  { name: "Phrasal Verbs", count: "50+" },
  { name: "Confusing Word Pairs", count: "30+" },
];

type Active = "home" | "lessons" | "resources" | "learn" | "about";

export function NavBar({
  active,
  showLessonsDropdown = false,
  showLearnDropdown = false,
}: {
  active?: Active;
  showLessonsDropdown?: boolean;
  showLearnDropdown?: boolean;
}) {
  const linkBase = "px-3 py-2 text-sm font-medium rounded-lg transition-colors";
  const activeCls = "text-blue-600 bg-blue-50";
  const idleCls = "text-slate-700 hover:text-blue-600 hover:bg-slate-50";

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-500" />
          <span className="font-semibold tracking-tight text-slate-900">ESL Hub</span>
        </a>

        {/* Primary nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <a href="#" className={`${linkBase} ${active === "home" ? activeCls : idleCls}`}>
            Home
          </a>

          {/* Lessons dropdown */}
          <div className="relative">
            <button
              className={`${linkBase} ${active === "lessons" ? activeCls : idleCls} flex items-center gap-1`}
            >
              Lessons
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {showLessonsDropdown && (
              <div className="absolute left-0 top-full z-40 mt-1 w-72 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
                <div className="mb-1 px-2 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  6 Modules · 36 Lessons
                </div>
                {LESSON_MODULES.map((m) => (
                  <a
                    key={m.name}
                    href="#"
                    className="flex items-center justify-between rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <span>{m.name}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                      {m.count}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#" className={`${linkBase} ${active === "resources" ? activeCls : idleCls}`}>
            Resources
          </a>

          {/* Learn dropdown */}
          <div className="relative">
            <button
              className={`${linkBase} ${active === "learn" ? activeCls : idleCls} flex items-center gap-1`}
            >
              Learn
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {showLearnDropdown && (
              <div className="absolute left-0 top-full z-40 mt-1 w-72 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
                <div className="mb-1 px-2 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  5 Card Types · 320+ Cards
                </div>
                {LEARN_TYPES.map((c) => (
                  <a
                    key={c.name}
                    href="#"
                    className="flex items-center justify-between rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-violet-50 hover:text-violet-600"
                  >
                    <span>{c.name}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                      {c.count}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#" className={`${linkBase} ${active === "about" ? activeCls : idleCls}`}>
            About
          </a>
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">
          <div className="relative hidden lg:block">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search lessons, resources…"
              className="h-9 w-56 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-sm outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>
          {/* Mobile hamburger placeholder */}
          <button className="rounded-lg border border-slate-200 p-2 text-slate-600 md:hidden">
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-blue-600 to-violet-500" />
          <span>Built for ESL learners · © 2026 ESL Hub</span>
        </div>
        <div className="flex gap-5">
          <a href="#" className="hover:text-blue-600">About</a>
          <a href="#" className="hover:text-blue-600">How to use</a>
          <a href="#" className="hover:text-blue-600">Teacher Hub</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({
  active,
  showLessonsDropdown,
  showLearnDropdown,
  children,
}: {
  active?: Active;
  showLessonsDropdown?: boolean;
  showLearnDropdown?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 font-['Inter']">
      <NavBar
        active={active}
        showLessonsDropdown={showLessonsDropdown}
        showLearnDropdown={showLearnDropdown}
      />
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
      <Footer />
    </div>
  );
}
