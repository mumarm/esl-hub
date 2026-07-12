import React from "react";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";

type Active = "home" | "lessons" | "resources" | "learn" | "about" | "teacher-hub";

export function PageShell({ active, children }: { active?: Active; children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-slate-50 font-sans">
      <NavBar active={active} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
      <Footer />
    </div>
  );
}
