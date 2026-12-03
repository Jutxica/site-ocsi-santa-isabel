import { ExternalLink } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";

export default async function ManaTitiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const SITE_LINKS = cms.settings.siteLinks;

  const gallery = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
    src: `/images/03_mana_titi/mana-titi-galeria-0${n}.webp`,
    alt: `Irmã Domingas Loureiro — Mana Titi (${n})`,
  }));

  return (
    <div>
      <PageHero
        eyebrow={dict.nav.about}
        title={dict.manaTiti.title}
        subtitle={dict.manaTiti.subtitle}
        image="/images/03_mana_titi/banner-mana-titi.webp"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
            {dict.manaTiti.bioTitle}
          </h2>
          {dict.manaTiti.bioParagraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg text-ink-muted leading-[1.8]"
            >
              {p}
            </p>
          ))}

          <blockquote className="my-10 border-l-2 border-terracotta pl-6 py-1">
            <p className="font-serif text-xl sm:text-2xl text-forest font-medium leading-relaxed">
              {dict.manaTiti.legacyStats}
            </p>
          </blockquote>

          <p className="text-base sm:text-lg text-ink-muted leading-[1.8]">
            {dict.manaTiti.closingParagraph}
          </p>

          {/* Foundation Callout */}
          <div className="my-12 rounded-2xl bg-forest text-white p-8 sm:p-10">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
              {dict.manaTiti.foundationTitle}
            </h3>
            <p className="mt-3 text-base text-white/85 leading-relaxed">
              {dict.manaTiti.foundationText}
            </p>
            <div className="mt-6">
              <a
                href={SITE_LINKS.sisterDomingas}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors"
              >
                {dict.manaTiti.foundationCta}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Entrevista em vídeo com Irmã Domingas */}
          <div className="pt-6 space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-forest">
              {loc === "pt"
                ? "Ouça a Irmã Domingas Loureiro"
                : "Hear from Sister Domingas Loureiro"}
            </h3>
            <YouTubeEmbed
              videoId={SITE_LINKS.youtubeSisterDomingasInterviewId}
              title={
                loc === "pt"
                  ? "Misericórdia és Tu — Entrevista com Amélia de Jesus e Domingas Loureiro"
                  : "Misericórdia és Tu — Interview with Amélia de Jesus & Sister Domingas"
              }
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest mb-8">
            {dict.manaTiti.galleryTitle}
          </h2>
          <ImageGalleryLightbox images={gallery} columns={3} featuredFirst />
        </div>
      </section>
    </div>
  );
}
