"use client";

import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { featuredProducts, products, productsCopy } from "@/lib/products";

// 6 produk = 2 baris di layar besar (3 kolom); diambil dari produk unggulan (satu per bidang usaha)
const HOME_LIMIT = 6;

export default function Products() {
  const { language } = useLanguage();
  const c = productsCopy[language];

  return (
    <section id="products" className="py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-accent text-sm font-medium mb-2">{c.eyebrow}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {c.title}
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-500 dark:text-zinc-400">{c.subtitle}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.slice(0, HOME_LIMIT).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>

        {products.length > HOME_LIMIT && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 px-6 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors hover:border-accent hover:text-accent"
            >
              {c.seeAll}
              <span className="text-xs text-zinc-400 dark:text-zinc-500">({products.length})</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}