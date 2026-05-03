import { Link } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-10 text-center shadow-sm">
        <div className="text-6xl font-semibold text-slate-900">404</div>
        <h1 className="mt-2 text-xl font-semibold text-slate-800">Page not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          Back to home
        </Link>
      </div>
    </PageShell>
  );
}
