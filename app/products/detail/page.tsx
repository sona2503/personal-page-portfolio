"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getProduct, productsCopy } from "@/lib/products";

// useSearchParams wajib dibungkus Suspense agar `next build` tidak error
export default function ProductDetailPage() {
  return (
    <Suspense fallback={<main className="min-h-screen pt-28 pb-24" />}>
      <ProductDetail />
    </Suspense>
  );
}

function ProductDetail() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") ?? "";
  const { language } = useLanguage();
  const c = productsCopy[language];
  const product = getProduct(slug);

  const backLink = (
    <Link
      href="/products"
      className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
      </svg>
      {c.back}
    </Link>
  );

  if (!product) {
    return (
      <main className="min-h-screen pt-28 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          {backLink}
          <p className="mt-8 text-zinc-500 dark:text-zinc-400">{c.notFound}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {backLink}

        {product.preview && (
          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">{c.livePreview}</h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{c.previewNote}</p>
              </div>
              <a
                href={product.preview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 dark:bg-white px-4 py-2 text-xs font-medium text-white dark:text-zinc-900 hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-colors"
              >
                {c.openNewTab}
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Bingkai browser berisi template */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-black/5">
              <div className="flex items-center gap-1.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>
              <iframe
                src={product.preview}
                title={product.name[language]}
                className="block h-[70vh] w-full bg-white"
                loading="lazy"
              />
            </div>
          </section>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800">
            <Image
              src={product.image}
              alt={product.name[language]}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {product.name[language]}
            </h1>
            <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
              {product.description[language]}
            </p>

            <h2 className="mt-8 text-sm font-semibold text-zinc-900 dark:text-white">{c.concepts}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.concepts[language].map((k) => (
                <span
                  key={k}
                  className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                >
                  {k}
                </span>
              ))}
            </div>

            <h2 className="mt-8 text-sm font-semibold text-zinc-900 dark:text-white">{c.features}</h2>
            <ul className="mt-3 space-y-2">
              {product.features[language].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <svg className="mt-0.5 w-4 h-4 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-sm font-semibold text-zinc-900 dark:text-white">{c.tech}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 text-xs text-zinc-600 dark:text-zinc-400"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 shimmer bg-accent text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-accent-light transition-colors"
              >
                {c.cta}
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              {product.url && (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  {c.visit}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}