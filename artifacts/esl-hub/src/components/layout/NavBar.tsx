import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Search, Menu } from "lucide-react";
import { MODULES } from "../../data/lessons";
import { LEARN_TYPES } from "../../data/learn";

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
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-500" />
          <span className="font-semibold tracking-tight text-slate-900">ESL Hub</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link to="/" className={`${linkBase} ${active === "home" ? activeCls : idleCls}`}>
            Home
          </Link>

          <div className="relative group">
            <Link to="/lessons" className={`${linkBase} ${active === "lessons" ? activeCls : idleCls} flex items-center gap-1`}>
              Lessons <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            <div className="absolute left-0 top-full z-40 mt-1 w-72 rounded-lg border border-slate-200 bg-white p-2 shadow-lg hidden group-hover:block">
              <div className="mb-1 px-2 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                6 Modules · 36 Lessons
              </div>
              {MODULES.map((m) => (
                <Link
                  key={m.id}
                  to={`/lessons#${m.slug}`}
                  className="flex items-center justify-between rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                >
                  <span>{m.title}</span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                    {m.lessons.length}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <Link to="/resources" className={`${linkBase} ${active === "resources" ? activeCls : idleCls}`}>
            Resources
          </Link>

          <div className="relative group">
            <Link to="/learn" className={`${linkBase} ${active === "learn" ? activeCls : idleCls} flex items-center gap-1`}>
              Learn <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            <div className="absolute left-0 top-full z-40 mt-1 w-72 rounded-lg border border-slate-200 bg-white p-2 shadow-lg hidden group-hover:block">
              <div className="mb-1 px-2 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                5 Card Types · 320+ Cards
              </div>
              {LEARN_TYPES.map((c) => (
                <Link
                  key={c.name}
                  to={`/learn/${c.slug}`}
                  className="flex items-center justify-between rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-violet-50 hover:text-violet-600"
                >
                  <span>{c.name}</span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                    {c.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <Link to="/about" className={`${linkBase} ${active === "about" ? activeCls : idleCls}`}>
            About
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="relative hidden lg:block">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search lessons, resources…"
              className="h-9 w-56 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-sm outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>
          <button className="rounded-lg border border-slate-200 p-2 text-slate-600 md:hidden">
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
