import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Bookmark, Search, Volume2, Share2, RotateCw, ArrowLeft } from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { FLASHCARDS, LEARN_TYPES, Flashcard } from "../data/learn";

function FlashcardItem({ card, bookmarked, onToggleBookmark }: { card: Flashcard, bookmarked: boolean, onToggleBookmark: () => void }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="group relative aspect-[4/3]" style={{ perspective: "1000px" }}>
      <div
        className={`relative h-full w-full rounded-lg border bg-white shadow-sm transition-all duration-500 cursor-pointer ${
          flipped ? "border-violet-300 ring-2 ring-violet-200 shadow-md" : "border-slate-200 hover:border-violet-300"
        }`}
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0)",
        }}
        onClick={() => setFlipped(!flipped)}
      >
        {/* Front */}
        <div 
          className="absolute inset-0 backface-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onToggleBookmark(); }}
            className={`absolute right-2.5 top-2.5 z-10 rounded-lg p-1.5 transition ${
              bookmarked ? "text-violet-600" : "text-slate-300 hover:text-violet-500"
            }`}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-violet-500" : ""}`} />
          </button>
          <span className="absolute left-2.5 top-2.5 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
            {card.category}
          </span>
          <div className="flex h-full flex-col items-center justify-center px-5 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">Front</div>
            <div className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{card.front}</div>
          </div>
          <div className="absolute bottom-2.5 left-2.5 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
            {card.level}
          </div>
          <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
            <RotateCw className="h-3 w-3" /> Flip
          </div>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 backface-hidden"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onToggleBookmark(); }}
            className={`absolute right-2.5 top-2.5 z-10 rounded-lg p-1.5 transition ${
              bookmarked ? "text-violet-600" : "text-slate-300 hover:text-violet-500"
            }`}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-violet-500" : ""}`} />
          </button>
          <div className="flex h-full flex-col items-center justify-center px-5 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-violet-500">Back</div>
            <div className="mt-1.5 text-sm font-medium text-slate-900">{card.back}</div>
            {card.example && <div className="mt-2 text-xs italic text-slate-500">“{card.example}”</div>}
          </div>
          <div className="absolute bottom-2.5 left-2.5 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
            {card.level}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LearnSection() {
  const { sectionSlug } = useParams<{ sectionSlug: string }>();
  const typeInfo = LEARN_TYPES.find(t => t.slug === sectionSlug);
  
  const [search, setSearch] = useState("");
  const [showBookmarked, setShowBookmarked] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeLevel, setActiveLevel] = useState<string>("All");

  useEffect(() => {
    const stored = localStorage.getItem("esl_hub_bookmarks");
    if (stored) {
      setBookmarks(JSON.parse(stored));
    }
    const url = new URL(window.location.href);
    const q = url.searchParams.get("q");
    if (q) setSearch(q);
  }, [sectionSlug]);

  useEffect(() => {
    setActiveCategory("All");
    setActiveLevel("All");
  }, [sectionSlug]);

  const toggleBookmark = (id: string) => {
    const newBookmarks = bookmarks.includes(id) 
      ? bookmarks.filter(b => b !== id)
      : [...bookmarks, id];
    setBookmarks(newBookmarks);
    localStorage.setItem("esl_hub_bookmarks", JSON.stringify(newBookmarks));
  };

  if (!typeInfo) return <PageShell><div>Not found</div></PageShell>;

  const sectionCards = FLASHCARDS.filter(c => c.section === sectionSlug);
  const sectionCategories = ["All", ...Array.from(new Set(sectionCards.map(c => c.category)))];
  const sectionLevels = ["All", ...Array.from(new Set(sectionCards.map(c => c.level)))];

  const cards = sectionCards
    .filter(c => !showBookmarked || bookmarks.includes(c.id))
    .filter(c => activeCategory === "All" || c.category === activeCategory)
    .filter(c => activeLevel === "All" || c.level === activeLevel)
    .filter(c => !search || c.front.toLowerCase().includes(search.toLowerCase()) || c.back.toLowerCase().includes(search.toLowerCase()));

  return (
    <PageShell active="learn">
      <div className="mb-6">
        <Link to="/learn" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to all decks
        </Link>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <span className={`inline-block rounded-full border px-2.5 py-1 text-xs font-medium ${typeInfo.color}`}>
          {typeInfo.count} cards
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
          {typeInfo.name}
        </h1>
      </div>

      <div className="mt-6 space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              placeholder={`Search ${typeInfo.name.toLowerCase()}…`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none focus:border-violet-500 focus:bg-white transition-colors"
            />
          </div>
          <button 
            onClick={() => setShowBookmarked(!showBookmarked)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              showBookmarked 
                ? "border-violet-500 bg-violet-50 text-violet-700" 
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Bookmark className={`h-4 w-4 ${showBookmarked ? "fill-violet-500" : ""}`} /> 
            Bookmarked ({bookmarks.filter(id => FLASHCARDS.find(c => c.id === id)?.section === sectionSlug).length})
          </button>
        </div>

        {sectionCategories.length > 2 && (
          <div className="border-t border-slate-100 pt-3">
            <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Category</div>
            <div className="flex flex-wrap gap-1.5">
              {sectionCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    activeCategory === cat
                      ? "border-violet-500 bg-violet-500 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-violet-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {sectionLevels.length > 2 && (
          <div className="border-t border-slate-100 pt-3">
            <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Level</div>
            <div className="flex flex-wrap gap-1.5">
              {sectionLevels.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setActiveLevel(lvl)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    activeLevel === lvl
                      ? "border-blue-500 bg-blue-500 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-slate-100 pt-3 text-xs text-slate-500">
          Showing <span className="font-medium text-slate-700">{cards.length}</span> of {sectionCards.length} cards
        </div>
      </div>

      {cards.length === 0 ? (
        <div className="py-20 text-center text-slate-500">No cards found.</div>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 animate-in fade-in duration-500 delay-200">
          {cards.map((c) => (
            <FlashcardItem 
              key={c.id} 
              card={c} 
              bookmarked={bookmarks.includes(c.id)}
              onToggleBookmark={() => toggleBookmark(c.id)}
            />
          ))}
        </div>
      )}
    </PageShell>
  );
}
