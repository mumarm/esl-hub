import React, { useState, useEffect } from "react";
import { BookOpen, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell";
import { MODULES } from "../data/lessons";

export default function LessonsIndex() {
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("esl_hub_completed_lessons");
    if (stored) {
      setCompletedLessons(JSON.parse(stored));
    }
  }, []);

  const totalLessons = 36;
  const progressPercent = Math.round((completedLessons.length / totalLessons) * 100);

  return (
    <PageShell active="lessons" showLessonsDropdown>
      <div className="flex flex-wrap items-end justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
          <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 transition-colors">
            <option>All levels</option>
            <option>A1 – A2</option>
            <option>B1 – B2</option>
            <option>C1 – C2</option>
          </select>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">Your progress</span>
          <span className="text-slate-500">{completedLessons.length} / {totalLessons} lessons completed</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-500 transition-all duration-1000"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
        {MODULES.map((m) => (
          <div
            key={m.slug}
            id={m.slug}
            className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md hover:border-blue-200 group"
          >
            <div className={`h-1.5 w-full bg-gradient-to-r ${m.color}`} />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Module {m.n} · {m.lessons.length} lessons
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{m.title}</h3>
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
                  <li key={l.slug}>
                    <Link
                      to={`/lessons/${m.slug}/${l.slug}`}
                      className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-slate-100 text-[11px] font-medium text-slate-600">
                          {i + 1}
                        </span>
                        <span className={completedLessons.includes(l.slug) ? "line-through text-slate-400" : ""}>{l.title}</span>
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-300" />
                    </Link>
                  </li>
                ))}
                {m.lessons.length > 6 && (
                  <li className="px-2.5 py-1.5 text-xs text-slate-500">
                    + {m.lessons.length - 6} more lessons
                  </li>
                )}
              </ul>

              <Link to={`/lessons/${m.slug}/${m.lessons[0]?.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:gap-1.5 transition-all">
                Open module <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
