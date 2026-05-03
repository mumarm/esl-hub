import { ChevronDown, Search } from "lucide-react";

const MODULES = [
  "1. Greetings & Introductions",
  "2. Daily Routines",
  "3. Food & Dining",
  "4. Travel & Directions",
  "5. Work & Career",
  "6. Culture & Idioms",
];

const CARD_TYPES = [
  "Vocabulary",
  "Phrasal Verbs",
  "Idioms",
  "Grammar Rules",
  "Pronunciation",
];

export function NavBar({ active }: { active?: "home" | "lessons" | "resources" | "learn" }) {
  const linkBase = "px-3 py-2 text-sm font-medium rounded-md transition-colors";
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
        <nav className="flex items-center gap-1">
          <a href="#" className={`${linkBase} ${active === "home" ? activeCls : idleCls}`}>
            Home
          </a>

          {/* Lessons dropdown */}
          <div className="group relative">
            <button
              className={`${linkBase} ${active === "lessons" ? activeCls : idleCls} flex items-center gap-1`}
            >
              Lessons
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="invisible absolute left-0 top-full mt-1 w-72 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
              <div className="mb-1 px-2 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                6 Modules · 36 Lessons
              </div>
              {MODULES.map((m) => (
                <a
                  key={m}
                  href="#"
                  className="block rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                >
                  {m}
                </a>
              ))}
            </div>
          </div>

          <a href="#" className={`${linkBase} ${active === "resources" ? activeCls : idleCls}`}>
            Resources
          </a>

          {/* Learn dropdown */}
          <div className="group relative">
            <button
              className={`${linkBase} ${active === "learn" ? activeCls : idleCls} flex items-center gap-1`}
            >
              Learn
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="invisible absolute left-0 top-full mt-1 w-64 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
              <div className="mb-1 px-2 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                5 Card Types · 320+ Cards
              </div>
              {CARD_TYPES.map((c) => (
                <a
                  key={c}
                  href="#"
                  className="block rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-violet-50 hover:text-violet-600"
                >
                  {c}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Search */}
        <div className="ml-auto flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search lessons, resources…"
              className="h-9 w-64 rounded-md border border-slate-200 bg-slate-50 pl-8 pr-3 text-sm outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>
          <button className="h-9 rounded-md bg-blue-600 px-3 text-sm font-medium text-white hover:bg-blue-700">
            Get Started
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
          <div className="h-6 w-6 rounded-md bg-gradient-to-br from-blue-600 to-violet-500" />
          <span>© 2026 ESL Hub · Free English learning resources</span>
        </div>
        <div className="flex gap-5">
          <a href="#" className="hover:text-blue-600">About</a>
          <a href="#" className="hover:text-blue-600">Contribute</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({
  active,
  children,
}: {
  active?: "home" | "lessons" | "resources" | "learn";
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 font-['Inter']">
      <NavBar active={active} />
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
      <Footer />
    </div>
  );
}
