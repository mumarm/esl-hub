import React from "react";
import { PageShell } from "../components/layout/PageShell";
import { BookOpen, GraduationCap, Library, Layers, Users, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const SECTIONS = [
  { icon: GraduationCap, label: "Lessons", desc: "36 bite-sized grammar lessons that get straight to the point.", to: "/lessons", color: "bg-blue-50 text-blue-600" },
  { icon: Layers, label: "Learn", desc: "Flashcards for vocabulary, idioms, phrasal verbs, and tricky concepts.", to: "/learn", color: "bg-violet-50 text-violet-600" },
  { icon: Library, label: "Resources", desc: "A curated directory of the best free English learning sites on the web.", to: "/resources", color: "bg-blue-50 text-blue-600" },
  { icon: Users, label: "Teacher Hub", desc: "Tools and worksheets I recommend to fellow educators.", to: "/teacher-hub", color: "bg-violet-50 text-violet-600" },
];

export default function About() {
  return (
    <PageShell active="about">
      <div className="max-w-2xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">

        {/* Icon header */}
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-500 text-white mb-6 shadow-sm" aria-hidden="true">
          <BookOpen className="h-6 w-6" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 mb-2 text-balance">
          About ESL Hub
        </h1>

        {/* Personal intro card */}
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-6">
          <p className="text-slate-700 leading-relaxed">
            Hi! I&#8217;m <strong className="text-slate-900">Umar</strong> — a teacher and communications consultant.
            I built this for my students and fellow teachers who are always hunting for reliable, free English learning tools in one place.
          </p>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Most of my students asked for a handy collection of resources to use outside class, so I curated lessons, flashcards, dictionaries, grammar references, and more — all in one quiet, ad-free place.
          </p>
          <a
            href="https://mumarm.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
          >
            Visit mumarm.com <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Why I built this */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-2">Why I built this</h2>
          <p className="text-slate-600 leading-relaxed">
            Learning a language is hard enough without having to navigate messy, ad-cluttered websites.
            I believe a clean, well-organised environment respects the learner&#8217;s time and attention.
            Everything here is free, open, and designed to stay that way.
          </p>
        </div>

        {/* What's inside */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">What&#8217;s inside</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {SECTIONS.map((s) => (
              <Link
                key={s.label}
                to={s.to}
                className="group flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className={`mt-0.5 rounded-lg p-1.5 ${s.color} shrink-0`}>
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {s.label}
                  </div>
                  <div className="mt-0.5 text-sm text-slate-500">{s.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Free forever */}
        <div className="mt-8 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-600 to-violet-500 p-6 text-white shadow-sm">
          <h2 className="text-base font-semibold">Free forever</h2>
          <p className="mt-1 text-sm text-blue-100">
            No logins. No subscriptions. No ads. Just learn.
          </p>
        </div>

      </div>
    </PageShell>
  );
}
