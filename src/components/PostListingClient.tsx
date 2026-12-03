"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ContentPost } from "@/data/content-posts";
import type { Locale } from "@/lib/site-config";

interface PostListingClientProps {
  locale: Locale;
  basePath: "noticias" | "blog";
  posts: ContentPost[];
}

function formatDate(dateStr: string, locale: Locale) {
  const date = new Date(`${dateStr}T12:00:00Z`);
  return new Intl.DateTimeFormat(locale === "pt" ? "pt-PT" : "en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function PostListingClient({
  locale,
  basePath,
  posts,
}: PostListingClientProps) {
  const allLabel = locale === "pt" ? "Todas" : "All";
  const readMoreLabel = locale === "pt" ? "Ler artigo completo" : "Read full article";
  const [activeCategory, setActiveCategory] = useState<string>(allLabel);

  const categories = [
    allLabel,
    ...Array.from(new Set(posts.map((p) => p[locale].category))),
  ];

  const filtered =
    activeCategory === allLabel
      ? posts
      : posts.filter((p) => p[locale].category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <div className="space-y-12">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-full transition-colors ${
              activeCategory === cat
                ? "bg-forest text-white"
                : "bg-white text-ink-muted border border-sand-dark hover:border-forest/40 hover:text-forest"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Article */}
      {featured && (
        <Link
          href={`/${locale}/${basePath}/${featured.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl overflow-hidden border border-sand-dark transition-colors hover:border-forest/35"
        >
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-sand-dark">
            <img
              src={featured.image}
              alt={featured[locale].title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-earth">
                <span className="uppercase tracking-wider">
                  {featured[locale].category}
                </span>
                <span className="text-ink-muted">·</span>
                <time className="text-ink-muted tabular-nums">
                  {formatDate(featured.date, locale)}
                </time>
              </div>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-forest group-hover:text-terracotta transition-colors leading-snug tracking-[-0.015em]">
                {featured[locale].title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {featured[locale].excerpt}
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-sand-dark flex items-center justify-between text-sm">
              <span className="text-xs text-ink-muted">
                {featured[locale].readTime}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-terracotta">
                {readMoreLabel}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Remaining Grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/${locale}/${basePath}/${post.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-sand-dark transition-colors hover:border-forest/35 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-sand-dark">
                <img
                  src={post.image}
                  alt={post[locale].title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-earth">
                    <span className="uppercase tracking-wider">
                      {post[locale].category}
                    </span>
                    <span className="text-ink-muted">·</span>
                    <time className="text-ink-muted tabular-nums">
                      {formatDate(post.date, locale)}
                    </time>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold text-forest group-hover:text-terracotta transition-colors leading-snug">
                    {post[locale].title}
                  </h3>
                  <p className="mt-2.5 text-sm text-ink-muted leading-relaxed line-clamp-3">
                    {post[locale].excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-sand-dark flex items-center justify-between text-xs">
                  <span className="text-ink-muted">{post[locale].readTime}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-terracotta">
                    {locale === "pt" ? "Ler mais" : "Read more"}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
