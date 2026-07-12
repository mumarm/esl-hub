import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ExternalLink, Search } from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { RESOURCES, CATEGORIES, LEVELS, TYPES } from "../data/resources";

function Pill({
  children,
  active,
  onClick,
  tone = "blue",
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick: () => void;
  tone?: "blue" | "violet" | "slate";
}) {
  const tones = {
    blue: active ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-600",
    violet: active ? "bg-violet-500 text-white border-violet-500" : "bg-white text-slate-700 border-slate-200 hover:border-violet-400 hover:text-violet-600",
    slate: active ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:border-slate-400",
  };
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-blue-500 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

export default function Resources() {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All levels");
  const [activeType, setActiveType] = useState("All types");
  const [sort, setSort] = useState<"featured" | "az">("featured");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get("q");
    if (q) setSearch(q);
  }, [location.search]);

  const q = search.trim().toLowerCase();
  const filteredResources = RESOURCES.filter(r => {
    if (q) {
      const haystack = `${r.title} ${r.provider} ${r.desc} ${r.cat} ${r.type}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (activeCategory !== "All" && r.cat !== activeCategory) return false;
    if (activeLevel !== "All levels" && !r.levels.includes(activeLevel) && !r.levels.includes("All levels")) return false;
    if (activeType !== "All types" && r.type !== activeType) return false;
    return true;
  }).sort((a, b) => sort === "az" ? a.title.localeCompare(b.title) : 0);

  return (
    <PageShell active="resources">
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
          Section 2 of 3
        </span>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Resources</h1>
        <p className="mt-1 max-w-2xl text-slate-600">
          82+ hand-picked external sites for learning English — organized into 9 categories.
          Filter by category, level and type.
        </p>
      </div>

      <div className="relative mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          type="search"
          aria-label="Search resources"
          placeholder="Search 82+ resources by name, provider or topic…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm shadow-sm outline-none focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
        />
      </div>

      <div className="mt-5 space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
        <div>
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Category
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Pill key={c} tone="violet" active={activeCategory === c} onClick={() => setActiveCategory(c)}>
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
              {LEVELS.map((l) => (
                <Pill key={l} tone="blue" active={activeLevel === l} onClick={() => setActiveLevel(l)}>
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
              {TYPES.map((t) => (
                <Pill key={t} tone="slate" active={activeType === t} onClick={() => setActiveType(t)}>
                  {t}
                </Pill>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
        <span>
          Showing <strong className="text-slate-700">{filteredResources.length}</strong> of {RESOURCES.length} resources
        </span>
        <select
          aria-label="Sort resources"
          value={sort}
          onChange={(e) => setSort(e.target.value as "featured" | "az")}
          className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <option value="featured">Sort: Featured</option>
          <option value="az">A → Z</option>
        </select>
      </div>

      {filteredResources.length === 0 ? (
        <div className="py-20 text-center text-slate-500">No resources found matching your criteria.</div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredResources.map((r, i) => (
            <a
              key={r.title}
              href={`https://${r.site}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-blue-200"
              style={{ animationDelay: `${(i % 10) * 50}ms` }}
            >
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {r.title}
                    </h3>
                    <div className="mt-0.5 text-xs text-slate-500">{r.provider}</div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-blue-600 transition-colors" />
                </div>

                <p className="mt-3 line-clamp-2 text-sm text-slate-600">{r.desc}</p>

                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4 text-[11px]">
                  <span className="rounded-full bg-violet-50 px-2 py-0.5 font-medium text-violet-700">
                    {r.cat}
                  </span>
                  {r.levels.map((l) => (
                    <span key={l} className="rounded-full bg-blue-50 px-2 py-0.5 font-medium text-blue-700">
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
      )}
    </PageShell>
  );
}
