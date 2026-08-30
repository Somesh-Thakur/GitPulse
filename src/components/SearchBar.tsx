"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { Search, X, Clock, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchBarProps {
  onSearch: (username: string) => void;
  searchHistory: string[];
  onClearHistory: () => void;
}

const PRESETS = ["torvalds", "shadcn", "leerob"];

export function SearchBar({
  onSearch,
  searchHistory,
  onClearHistory,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  /* ⌘K / Ctrl+K → focus search */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Debounce search when typing (600ms delay after user stops typing, min 2 chars)
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) return;

    const timer = setTimeout(() => {
      onSearch(query.trim());
    }, 600);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handlePreset = (username: string) => {
    setQuery(username);
    onSearch(username);
  };

  return (
    <section className="flex flex-col items-center text-center max-w-2xl mx-auto w-full pt-4 md:pt-12">
      {/* ── Headline ── */}
      <h1
        className="text-3xl sm:text-4xl md:text-5xl font-light text-on-surface mb-8 leading-[1.1]"
        style={{ letterSpacing: "-0.02em" }}
      >
        Explore the Open Source Graph
      </h1>

      {/* ── Search input ── */}
      <form onSubmit={handleSubmit} className="relative w-full group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-outline-variant group-focus-within:text-primary transition-colors" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-surface-container-low/90 backdrop-blur-md border border-white/10 rounded-xl py-4 pl-12 pr-28 text-base text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
          placeholder="Search GitHub username (e.g. torvalds, shadcn)..."
          autoComplete="off"
          spellCheck={false}
        />

        <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-2">
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-outline-variant hover:text-on-surface transition-colors p-1"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
          <kbd className="hidden sm:inline font-mono text-[11px] text-outline-variant bg-surface-container-highest px-2 py-1 rounded border border-white/5">
            ⌘K
          </kbd>
          <button
            type="submit"
            className="bg-primary/10 text-primary hover:bg-primary/20 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border border-primary/20 active:scale-95"
          >
            Search
          </button>
        </div>
      </form>

      {/* ── Quick presets ── */}
      <div className="mt-6 flex flex-wrap justify-center gap-3 items-center text-sm">
        <span className="text-outline-variant mr-1 flex items-center gap-1.5">
          <Sparkles size={14} />
          Quick Search:
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => handlePreset(preset)}
            className="px-4 py-1.5 rounded-full glass-substrate text-secondary hover:text-on-surface hover:border-white/20 transition-colors active:scale-95"
          >
            {preset}
          </button>
        ))}
      </div>

      {/* ── Search history ── */}
      <AnimatePresence>
        {searchHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-4 flex flex-wrap justify-center gap-2 items-center text-sm"
          >
            <Clock size={14} className="text-outline-variant" />
            {searchHistory.map((item) => (
              <button
                key={item}
                onClick={() => handlePreset(item)}
                className="px-3 py-1 rounded-full bg-surface-container-high/50 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50 transition-colors text-xs active:scale-95"
              >
                {item}
              </button>
            ))}
            <button
              onClick={onClearHistory}
              className="px-2 py-1 text-xs text-outline-variant hover:text-error transition-colors"
            >
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
