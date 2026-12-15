"use client";

import * as React from "react";
import { Search, ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/content";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

export function FaqExplorer() {
  const [query, setQuery] = React.useState("");
  const categories = Array.from(new Set(FAQ_ITEMS.map((i) => i.category)));
  const [selectedCat, setSelectedCat] = React.useState<string>("All");

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchesCat = selectedCat === "All" || item.category === selectedCat;
    const q = query.trim().toLowerCase();
    const matchesText =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesText;
  });

  return (
    <div className="space-y-6">
      <search className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7B8CC]"
            aria-hidden="true"
          />
          <label htmlFor="faq-search" className="sr-only">
            Search frequently asked questions
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g., portal, confidentiality, PWA)..."
            className="dz-input w-full rounded-xl pl-11 pr-4 py-3"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              aria-pressed={selectedCat === cat}
              className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCat === cat
                  ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#78EEFF]"
                  : "border-[#64BEFF]/20 bg-[#07162D]/80 text-[#A7B8CC] hover:text-[#F7FAFF]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </search>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <GlassPanel className="p-8 text-center text-sm text-[#A7B8CC]">
            No questions matched &ldquo;{query}&rdquo;. Try another keyword or
            reach out directly via our Contact page.
          </GlassPanel>
        ) : (
          filtered.map((item) => (
            <details
              key={item.question}
              className="group dz-glass rounded-2xl transition-colors open:border-[#00D9FF]/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6">
                <div className="space-y-1.5">
                  <Badge tone="slate">{item.category}</Badge>
                  <h2 className="font-display text-base font-semibold text-[#F7FAFF] sm:text-lg">
                    {item.question}
                  </h2>
                </div>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#78EEFF] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-[#64BEFF]/12 px-5 pb-5 pt-4 text-sm leading-relaxed text-[#A7B8CC] sm:px-6 sm:pb-6">
                {item.answer}
              </div>
            </details>
          ))
        )}
      </div>
    </div>
  );
}
