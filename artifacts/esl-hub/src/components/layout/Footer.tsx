import React from "react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-blue-600 to-violet-500" />
          <span>Built for ESL learners · © 2026 ESL Hub</span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Link to="/teacher-hub" className="hover:text-blue-600 transition-colors">
            Teacher Hub
          </Link>
          <a
            href="https://creativecommons.org/publicdomain/zero/1.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
            title="Released into the public domain — free to use, copy, modify, and distribute"
          >
            CC0 1.0
          </a>
          <a
            href="https://mumarm.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            Made by Umar
          </a>
        </div>
      </div>
    </footer>
  );
}
