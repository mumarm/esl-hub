import React from "react";
import { PageShell } from "../components/layout/PageShell";
import { ExternalLink } from "lucide-react";
import { RESOURCES } from "../data/resources";

export default function TeacherHub() {
  const teacherResources = RESOURCES.filter(r => r.cat === "Teacher Resources");

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">For Educators</span>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 mb-6">Teacher Hub</h1>
        
        <p className="text-slate-600 mb-8 text-lg">
          Welcome, educators. This hub is designed to be a reliable reference point you can send your students to for self-paced review.
        </p>

        <h2 className="text-xl font-semibold text-slate-900 mb-4">Curated Teacher Tools</h2>
        <div className="grid gap-4 sm:grid-cols-2 mb-12">
          {teacherResources.map(r => (
            <a 
              key={r.title}
              href={`https://${r.site}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-center rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-blue-200 group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{r.title}</span>
                <ExternalLink className="h-4 w-4 text-slate-300 group-hover:text-blue-600 transition-colors" />
              </div>
              <span className="text-sm text-slate-500">{r.desc}</span>
            </a>
          ))}
          {teacherResources.length === 0 && (
            <div className="col-span-2 py-8 text-center rounded border border-dashed border-slate-300 text-slate-500">
              Teacher resources will be populated here shortly.
            </div>
          )}
        </div>

        <div className="rounded-lg border border-violet-200 bg-violet-50 p-6">
          <h3 className="font-semibold text-violet-900 mb-2">Suggest a Resource</h3>
          <p className="text-sm text-violet-800 mb-4">
            Know a great tool, worksheet generator, or activity database that should be included in the hub? Let us know.
          </p>
          <button className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 transition-colors">
            Submit Recommendation
          </button>
        </div>
      </div>
    </PageShell>
  );
}
