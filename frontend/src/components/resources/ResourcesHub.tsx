"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Calculator, ArrowRight, CheckCircle2 } from "lucide-react";
import { EDUCATION_ARTICLES, type EducationArticle } from "@/lib/content";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ModalDialog } from "@/components/ui/ModalDialog";

const CATEGORIES = ["All", "UAE Credit", "Debt Strategy", "Cash Flow", "Mindset"] as const;

export function ResourcesHub() {
  const [category, setCategory] = React.useState<(typeof CATEGORIES)[number]>("All");
  const [activeArticle, setActiveArticle] = React.useState<EducationArticle | null>(null);

  // Educational client-only DBR clarity estimator (never persisted or transmitted)
  const [income, setIncome] = React.useState("18000");
  const [monthlyObligations, setMonthlyObligations] = React.useState("7800");

  const incomeNum = Math.max(0, Number(income) || 0);
  const obligNum = Math.max(0, Number(monthlyObligations) || 0);
  const dbr = incomeNum > 0 ? Math.min(100, Math.round((obligNum / incomeNum) * 100)) : 0;

  const dbrBand =
    dbr <= 35
      ? { label: "Manageable Range", tone: "emerald" as const, note: "Illustrative ratio leaves healthy room for essentials and reserve building." }
      : dbr <= 50
      ? { label: "Watchful Threshold", tone: "amber" as const, note: "Approaching typical UAE retail DBR benchmarks; structured budgeting can help protect liquidity." }
      : { label: "High Cash-Flow Pressure", tone: "rose" as const, note: "Monthly commitments absorb over half of income; a confidential advisory review may help map structured options." };

  const filtered =
    category === "All"
      ? EDUCATION_ARTICLES
      : EDUCATION_ARTICLES.filter((a) => a.category === category);

  return (
    <div className="space-y-14">
      {/* Educational Interactive DBR Clarity Tool */}
      <GlassPanel elevated className="p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#78EEFF]">
              <Calculator className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
              Educational Tool (Illustrative Only)
            </div>
            <h2 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
              UAE Debt-to-Burden (DBR) Clarity Estimator
            </h2>
            <p className="text-sm leading-relaxed text-[#A7B8CC]">
              Explore how monthly credit installments compare against monthly net
              income. Calculations run privately in your browser and are never saved.
            </p>

            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="calc-income" className="text-sm font-medium text-[#F7FAFF]">
                  Monthly Net Income (AED)
                </label>
                <input
                  id="calc-income"
                  type="text"
                  inputMode="numeric"
                  value={income}
                  onChange={(e) => setIncome(e.target.value.replace(/[^\d]/g, ""))}
                  className="dz-input rounded-xl px-4 py-3"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="calc-obligations" className="text-sm font-medium text-[#F7FAFF]">
                  Total Monthly Commitments (AED)
                </label>
                <input
                  id="calc-obligations"
                  type="text"
                  inputMode="numeric"
                  value={monthlyObligations}
                  onChange={(e) =>
                    setMonthlyObligations(e.target.value.replace(/[^\d]/g, ""))
                  }
                  className="dz-input rounded-xl px-4 py-3"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#64BEFF]/20 bg-[#020B1C]/75 p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider text-[#A7B8CC]">
                Illustrative Ratio
              </span>
              <Badge tone={dbrBand.tone}>{dbrBand.label}</Badge>
            </div>
            <p className="mt-3 font-display text-5xl font-extrabold text-[#F7FAFF]">
              {dbr}
              <span className="text-2xl text-[#00D9FF]">%</span>
            </p>
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#0B1E38]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00D9FF] to-[#168BFF] transition-all duration-300"
                style={{ width: `${dbr}%` }}
              />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#A7B8CC]">
              {dbrBand.note}
            </p>
            <Link href="/register" className="mt-5 block">
              <Button size="sm" variant="outline" className="w-full">
                Discuss Your Position Confidentially
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </GlassPanel>

      {/* Education Library */}
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
              Financial Education Guides
            </h2>
            <p className="mt-1 text-sm text-[#A7B8CC]">
              Practical, jargon-free reading tailored for UAE residents.
            </p>
          </div>
          <div role="group" aria-label="Filter education guides" className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  category === c
                    ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#78EEFF]"
                    : "border-[#64BEFF]/20 bg-[#07162D]/80 text-[#A7B8CC] hover:text-[#F7FAFF]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {filtered.map((article) => (
            <GlassPanel
              key={article.slug}
              interactive
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="blue">{article.category}</Badge>
                  <span className="text-xs text-[#A7B8CC]">{article.readTime}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#F7FAFF]">
                  {article.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setActiveArticle(article)}
                >
                  <BookOpen className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                  Read Guide
                </Button>
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>

      <ModalDialog
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title || ""}
        description={
          activeArticle ? `${activeArticle.category} · ${activeArticle.readTime}` : undefined
        }
      >
        {activeArticle && (
          <div className="space-y-5">
            <div className="rounded-xl border border-[#00D9FF]/25 bg-[#00D9FF]/8 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#78EEFF]">
                Key Takeaways
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-[#F7FAFF]">
                {activeArticle.keyTakeaways.map((k) => (
                  <li key={k} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                      aria-hidden="true"
                    />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeArticle.sections.map((sec) => (
              <div key={sec.heading} className="space-y-1.5">
                <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                  {sec.heading}
                </h2>
                <p className="text-sm leading-relaxed text-[#A7B8CC]">
                  {sec.body}
                </p>
              </div>
            ))}

            <div className="flex justify-end gap-3 border-t border-[#64BEFF]/15 pt-4">
              <Button variant="secondary" onClick={() => setActiveArticle(null)}>
                Close
              </Button>
              <Link href="/register" onClick={() => setActiveArticle(null)}>
                <Button variant="primary">Start Your Assessment</Button>
              </Link>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
