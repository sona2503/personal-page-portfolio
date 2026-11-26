"use client";

import { useState } from "react";
import ProductCard from "@/components/products/ProductCard";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { products, productsCopy } from "@/lib/products";

const FILTERS = ["all", "company-profile", "personal-page", "app"] as const;
type Filter = (typeof FILTERS)[number];

export default function ProductsPage() {
  const { language } = useLanguage();
  const c = productsCopy[language];
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "all" ? products : products.filter((p) => p.group === filter);

  return (
    <main className="min-h-screen pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent text-sm font-medium mb-2">{c.eyebrow}</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
          {c.title}
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-500 dark:text-zinc-400">{c.subtitle}</p>

        {/* Filter kategori */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {FILTERS.map((f) => {
            const count = f === "all" ? products.length : products.filter((p) => p.group === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  active
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900"
                    : "border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
                }`}
              >
                {c.groups[f]}
                <span className={`text-xs ${active ? "opacity-70" : "text-zinc-400 dark:text-zinc-500"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </main>
  );
}