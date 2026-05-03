import React from "react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-blue-600 to-violet-500" />
          <span>Built for ESL learners · © 2026 ESL Hub</span>
        </div>
        <div className="flex gap-5">
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/how-to-use" className="hover:text-blue-600">How to use</Link>
          <Link to="/teacher-hub" className="hover:text-blue-600">Teacher Hub</Link>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>
      </div>
    </footer>
  );
}
