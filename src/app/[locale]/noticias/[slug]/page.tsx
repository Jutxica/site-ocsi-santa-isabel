import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { NEWS_ITEMS } from "@/data/content-posts";
import { getCmsData } from "@/lib/cms-store";
import { LOCALES, type Locale } from "@/lib/site-config";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    NEWS_ITEMS.map((item) => ({ locale, slug: item.slug }))
  );
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const post = cms.news.find((p) => p.slug === slug);

  if (!post) notFound();

  const content = post[loc];
  const dateFormatted = new Intl.DateTimeFormat(
    loc === "pt" ? "pt-PT" : "en-US",
    { day: "2-digit", month: "long", year: "numeric" }
  ).format(new Date(`${post.date}T12:00:00Z`));

  return (
    <article className="bg-sand py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href={`/${loc}/noticias`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {loc === "pt" ? "Voltar para Notícias" : "Back to News"}
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-earth">
            <span className="uppercase tracking-wider">{content.category}</span>
            <span className="text-ink-muted">·</span>
            <time className="text-ink-muted tabular-nums">{dateFormatted}</time>
            <span className="text-ink-muted">·</span>
            <span className="text-ink-muted">{content.readTime}</span>
          </div>
          <h1 className="font-serif text-[clamp(1.9rem,4vw,3rem)] font-semibold text-forest leading-[1.15] tracking-[-0.02em]">
            {content.title}
          </h1>
          <p className="text-sm font-medium text-ink-muted">{content.author}</p>
        </header>

        <div className="overflow-hidden rounded-2xl bg-sand-dark aspect-[16/9]">
          <img
            src={post.image}
            alt={content.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5 max-w-[68ch]">
          {content.body.map((paragraph, i) => (
            <p
              key={i}
              className="text-base sm:text-lg text-ink-muted leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {post.youtubeId && (
          <div className="pt-2">
            <YouTubeEmbed videoId={post.youtubeId} title={content.title} />
          </div>
        )}

        <div className="pt-8 border-t border-sand-dark flex flex-wrap items-center justify-between gap-4">
          {post.relatedHref ? (
            <Link
              href={`/${loc}${post.relatedHref}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
            >
              {dict.common.learnMore}
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <span />
          )}
          <Link
            href={`/${loc}/doe-agora`}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors"
          >
            <Heart className="w-4 h-4 fill-current" />
            {dict.common.donateNow}
          </Link>
        </div>
      </div>
    </article>
  );
}
