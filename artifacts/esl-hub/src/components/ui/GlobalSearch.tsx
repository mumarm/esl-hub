import React, { useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function GlobalSearch() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      // For now, we'll just navigate to a generic search or handle it here
      console.log("Searching for:", query);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        placeholder="Search lessons, resources, flashcards…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="h-12 w-full rounded-lg border border-slate-200 bg-slate-50 pl-11 pr-32 text-sm shadow-sm outline-none focus:border-blue-500 focus:bg-white transition-colors"
      />
      <button 
        type="submit"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
      >
        Search
      </button>
    </form>
  );
}
