import React from "react";
import { PageShell } from "../components/layout/PageShell";
import { LEARN_TYPES } from "../data/learn";
import { Link } from "react-router-dom";

export default function Learn() {
  return (
    <PageShell active="learn" showLearnDropdown>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
          Section 3 of 3
        </span>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
          Learn — Flashcards
        </h1>
        <p className="mt-1 max-w-2xl text-slate-600">
          320+ flashcards across 5 types. Tap any card to flip and reveal the meaning, example, and
          level. Bookmark cards to review later.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        {LEARN_TYPES.map((t, i) => (
          <Link
            key={t.name}
            to={`/learn/${t.slug}`}
            className="group rounded-lg border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-violet-300"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <span className={`inline-block rounded-full border px-2.5 py-1 text-xs font-medium ${t.color}`}>
              {t.count} cards
            </span>
            <div className="mt-4 text-xl font-semibold text-slate-900 group-hover:text-violet-600 transition-colors">{t.name}</div>
            <p className="mt-2 text-sm text-slate-500">
              Practice and master {t.name.toLowerCase()} with interactive flip cards.
            </p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
