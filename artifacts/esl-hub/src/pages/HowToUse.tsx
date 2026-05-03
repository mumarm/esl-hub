import React from "react";
import { PageShell } from "../components/layout/PageShell";

export default function HowToUse() {
  return (
    <PageShell>
      <div className="max-w-2xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 mb-6">How to use this hub</h1>
        
        <div className="prose prose-slate prose-blue prose-p:text-slate-600 prose-headings:text-slate-900 max-w-none">
          <p>
            The ESL Hub is completely modular. You don't need to start at Lesson 1. Pick the topics you need help with right now.
          </p>

          <h3>For Self-Study</h3>
          <ol>
            <li><strong>Assess your weak points:</strong> Browse the Lessons index. If you struggle with Tenses, start Module B.</li>
            <li><strong>Practice daily:</strong> Spend 5 minutes a day in the Learn section flipping through Idioms or Phrasal Verbs.</li>
            <li><strong>Bookmark what matters:</strong> Save flashcards that you find difficult so you can review them later.</li>
            <li><strong>Go deeper:</strong> When our micro-lessons aren't enough, find comprehensive guides in the Resources section.</li>
          </ol>

          <h3>For Teachers</h3>
          <p>
            Feel free to use these materials in your classroom. The visual sentence diagrams are especially useful for projecting on a screen while explaining sentence structure.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
