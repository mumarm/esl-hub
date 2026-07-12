import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { MODULES } from "../../data/lessons";
import { LEARN_TYPES } from "../../data/learn";
import { GlobalSearch } from "../ui/GlobalSearch";

type Active = "home" | "lessons" | "resources" | "learn" | "about" | "teacher-hub";

function useClickOutside(ref: React.RefObject<HTMLElement>, onClose: () => void) {
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [ref, onClose]);
}

function Dropdown({
  label,
  to,
  active,
  linkBase,
  activeCls,
  idleCls,
  children,
}: {
  label: string;
  to: string;
  active: boolean;
  linkBase: string;
  activeCls: string;
  idleCls: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null!);
  useClickOutside(ref, () => setOpen(false));

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`${linkBase} ${active ? activeCls : idleCls} flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          className="absolute left-0 top-full z-40 w-72 rounded-lg border border-slate-200 bg-white p-2 shadow-lg"
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function NavBar({ active }: { active?: Active }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const linkBase = "px-3 py-2 text-sm font-medium rounded-lg transition-colors";
  const activeCls = "text-blue-600 bg-blue-50";
  const idleCls = "text-slate-700 hover:text-blue-600 hover:bg-slate-50";

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-500" />
          <span className="font-semibold tracking-tight text-slate-900">ESL Hub</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Dropdown
            label="Lessons"
            to="/lessons"
            active={active === "lessons"}
            linkBase={linkBase}
            activeCls={activeCls}
            idleCls={idleCls}
          >
            <div className="mb-1 px-2 pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              6 Modules · 36 Lessons
            </div>
            <Link
              to="/lessons"
              className="flex items-center rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600"
            >
              All Lessons
            </Link>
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
          </Dropdown>

          <Dropdown
            label="Learn"
            to="/learn"
            active={active === "learn"}
            linkBase={linkBase}
            activeCls={activeCls}
            idleCls={idleCls}
          >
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
          </Dropdown>

          <Link
            to="/resources"
            className={`${linkBase} ${active === "resources" ? activeCls : idleCls}`}
          >
            Resources
          </Link>

          <Link
            to="/teacher-hub"
            className={`${linkBase} ${active === "teacher-hub" ? activeCls : idleCls}`}
          >
            Teacher Hub
          </Link>

          <Link to="/about" className={`${linkBase} ${active === "about" ? activeCls : idleCls}`}>
            About
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden lg:block">
            <GlobalSearch variant="compact" />
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="mx-auto max-w-6xl space-y-3 px-6 py-4">
            <div className="lg:hidden">
              <GlobalSearch variant="compact" />
            </div>
            <nav className="flex flex-col gap-1">
              <Link
                to="/lessons"
                className={`${linkBase} ${active === "lessons" ? activeCls : idleCls}`}
              >
                Lessons
              </Link>
              <div className="ml-3 grid gap-0.5">
                {MODULES.map((m) => (
                  <Link
                    key={m.id}
                    to={`/lessons#${m.slug}`}
                    className="flex items-center justify-between rounded px-2 py-1 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <span>{m.title}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                      {m.lessons.length}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                to="/learn"
                className={`${linkBase} ${active === "learn" ? activeCls : idleCls}`}
              >
                Learn
              </Link>
              <div className="ml-3 grid gap-0.5">
                {LEARN_TYPES.map((c) => (
                  <Link
                    key={c.name}
                    to={`/learn/${c.slug}`}
                    className="flex items-center justify-between rounded px-2 py-1 text-sm text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                  >
                    <span>{c.name}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                      {c.count}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                to="/resources"
                className={`${linkBase} ${active === "resources" ? activeCls : idleCls}`}
              >
                Resources
              </Link>
              <Link
                to="/teacher-hub"
                className={`${linkBase} ${active === "teacher-hub" ? activeCls : idleCls}`}
              >
                Teacher Hub
              </Link>
              <Link to="/about" className={`${linkBase} ${active === "about" ? activeCls : idleCls}`}>
                About
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
