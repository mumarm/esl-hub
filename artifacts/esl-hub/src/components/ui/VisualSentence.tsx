import React from "react";
import { VisualToken } from "../../data/lessons";
import { Lightbulb } from "lucide-react";

const POS_LEGEND = [
  { name: "Pronoun", color: "bg-violet-500" },
  { name: "Verb", color: "bg-red-500" },
  { name: "Noun", color: "bg-blue-500" },
  { name: "Adverb", color: "bg-amber-500" },
];

export function VisualSentence({ tokens }: { tokens: VisualToken[] }) {
  return (
    <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <Lightbulb className="h-4 w-4 text-amber-500" /> Visual Example
      </div>
      <p className="mt-1 text-xs text-slate-500">
        Each word is color-coded by part of speech. Hover to see the label.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {tokens.map((t, i) => (
          <div key={i} className="group relative">
            <span className={`inline-flex items-center rounded-lg px-3 py-2 text-base font-medium text-white shadow-sm ${t.color}`}>
              {t.word}
            </span>
            <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity">
              {t.pos}
            </span>
          </div>
        ))}
        <span className="text-2xl text-slate-400">.</span>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-3">
        {POS_LEGEND.map((p) => (
          <div key={p.name} className="flex items-center gap-1.5 text-xs text-slate-600">
            <span className={`h-3 w-3 rounded ${p.color}`} />
            {p.name}
          </div>
        ))}
      </div>
    </section>
  );
}
