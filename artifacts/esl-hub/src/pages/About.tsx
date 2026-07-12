import React from "react";
import { PageShell } from "../components/layout/PageShell";
import { BookOpen } from "lucide-react";

export default function About() {
  return (
    <PageShell active="about">
      <div className="max-w-2xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-500 text-white mb-6 shadow-sm">
          <BookOpen className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 mb-6">About ESL Hub</h1>

        <div className="prose prose-slate prose-blue prose-p:text-slate-600 prose-headings:text-slate-900 max-w-none">
          <p>
            Hi! I am <strong>Umar</strong>, a teacher and communications consultant.
            I made this resource for my students and fellow teachers who are always looking for reliable, free English learning tools in one place.
          </p>

          <p>
            Most of my students asked for a handy collection of resources they could use outside class,
            so I curated this list — lessons, flashcards, dictionaries, grammar references, and more — to help them in their language learning journey.
          </p>

          <h3>What’s inside?</h3>
          <ul>
            <li><strong>Lessons:</strong> 36 bite-sized grammar lessons that get straight to the point.</li>
            <li><strong>Learn:</strong> Daily flashcards for vocabulary, idioms, phrasal verbs, and tricky concepts.</li>
            <li><strong>Resources:</strong> A curated directory of the best free English learning sites on the web.</li>
            <li><strong>Teacher Hub:</strong> Tools and worksheets I recommend to fellow educators.</li>
          </ul>

          <h3>Why I built this</h3>
          <p>
            Learning a language is hard enough without having to navigate messy websites.
            I believe a clean, well-organized environment respects the learner’s time and attention.
            Everything here is free, open, and designed to stay that way.
          </p>

          <div className="mt-10 rounded-lg bg-blue-50 p-6 border border-blue-100">
            <h4 className="text-blue-900 mt-0">Free forever</h4>
            <p className="text-blue-800 mb-0">
              No logins. No subscriptions. Just learn.
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
