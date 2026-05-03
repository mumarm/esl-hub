import React, { useState, useEffect, useMemo, useRef } from "react";
import { Search, GraduationCap, Library, Layers, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ALL_LESSONS } from "../../data/lessons";
import { RESOURCES } from "../../data/resources";
import { FLASHCARDS } from "../../data/learn";

type Hit = {
  kind: "lesson" | "resource" | "flashcard";
  title: string;
  subtitle: string;
  to: string;
};

const LESSON_INDEX: Hit[] = ALL_LESSONS.map((l) => ({
  kind: "lesson",
  title: l.title,
  subtitle: `${l.module} · Level ${l.level}`,
  to: `/lessons/${l.moduleSlug}/${l.slug}`,
}));

const RESOURCE_INDEX: Hit[] = RESOURCES.map((r) => ({
  kind: "resource",
  title: r.title,
  subtitle: `${r.cat} · ${r.provider}`,
  to: `/resources?q=${encodeURIComponent(r.title)}`,
}));

const FLASHCARD_INDEX: Hit[] = FLASHCARDS.map((c) => ({
  kind: "flashcard",
  title: c.front,
  subtitle: `${c.category} · ${c.section.replace("-", " ")}`,
  to: `/learn/${c.section}?q=${encodeURIComponent(c.front)}`,
}));

const ALL_HITS: Hit[] = [...LESSON_INDEX, ...RESOURCE_INDEX, ...FLASHCARD_INDEX];

const KIND_META = {
  lesson: { label: "Lessons", icon: GraduationCap, color: "text-blue-600 bg-blue-50" },
  resource: { label: "Resources", icon: Library, color: "text-violet-600 bg-violet-50" },
  flashcard: { label: "Flashcards", icon: Layers, color: "text-rose-600 bg-rose-50" },
} as const;

export function GlobalSearch({ variant = "large" }: { variant?: "large" | "compact" }) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim().toLowerCase()), 150);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const results = useMemo(() => {
    if (!debounced) return [] as Hit[];
    const q = debounced;
    const matches = ALL_HITS.filter(
      (h) => h.title.toLowerCase().includes(q) || h.subtitle.toLowerCase().includes(q),
    ).slice(0, 18);
    return matches;
  }, [debounced]);

  const grouped = useMemo(() => {
    const g: Record<Hit["kind"], Hit[]> = { lesson: [], resource: [], flashcard: [] };
    for (const h of results) g[h.kind].push(h);
    return g;
  }, [results]);

  const flat = results;

  function go(hit: Hit) {
    setOpen(false);
    setQuery("");
    navigate(hit.to);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(flat.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (flat[activeIndex]) go(flat[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const isCompact = variant === "compact";
  const inputClass = isCompact
    ? "h-9 w-56 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-7 text-sm outline-none focus:border-blue-500 focus:bg-white"
    : "h-12 w-full rounded-lg border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm shadow-sm outline-none focus:border-blue-500 focus:bg-white transition-colors";
  const iconLeftClass = isCompact ? "left-2.5 h-4 w-4" : "left-3.5 h-5 w-5";

  return (
    <div ref={wrapperRef} className="relative w-full">
      <Search className={`pointer-events-none absolute ${iconLeftClass} top-1/2 -translate-y-1/2 text-slate-400`} />
      <input
        type="search"
        placeholder={isCompact ? "Search lessons, resources…" : "Search lessons, resources, flashcards…"}
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActiveIndex(0);
        }}
        onKeyDown={onKeyDown}
        className={inputClass}
        aria-label="Global search"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            setOpen(false);
          }}
          className={`absolute ${isCompact ? "right-2" : "right-3"} top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700`}
          aria-label="Clear search"
        >
          <X className={isCompact ? "h-3.5 w-3.5" : "h-4 w-4"} />
        </button>
      )}

      {open && debounced && (
        <div
          className={`absolute left-0 right-0 z-50 mt-2 max-h-[28rem] overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-xl ${
            isCompact ? "w-80" : ""
          }`}
        >
          {flat.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-500">
              No results for <span className="font-medium text-slate-700">"{query}"</span>
            </div>
          ) : (
            <div className="py-1">
              {(Object.keys(grouped) as Hit["kind"][]).map((kind) => {
                const items = grouped[kind];
                if (!items.length) return null;
                const meta = KIND_META[kind];
                const Icon = meta.icon;
                return (
                  <div key={kind} className="py-1">
                    <div className="flex items-center gap-2 px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      <span className={`inline-flex h-5 w-5 items-center justify-center rounded ${meta.color}`}>
                        <Icon className="h-3 w-3" />
                      </span>
                      {meta.label} ({items.length})
                    </div>
                    {items.map((hit) => {
                      const flatIdx = flat.indexOf(hit);
                      const isActive = flatIdx === activeIndex;
                      return (
                        <button
                          key={`${hit.kind}-${hit.title}-${hit.to}`}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIdx)}
                          onClick={() => go(hit)}
                          className={`flex w-full items-start gap-3 px-3 py-2 text-left text-sm transition-colors ${
                            isActive ? "bg-blue-50" : "hover:bg-slate-50"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-medium text-slate-900">{hit.title}</div>
                            <div className="truncate text-xs text-slate-500">{hit.subtitle}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
