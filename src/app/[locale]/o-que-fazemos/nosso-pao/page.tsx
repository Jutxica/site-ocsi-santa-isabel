import Link from "next/link";
import { ArrowLeft, Heart, MessageCircle, ExternalLink } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function NossoPaoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const SITE_LINKS = cms.settings.siteLinks;
  const l = (path: string) => `/${loc}${path}`;

  const gallery = [1, 2, 3, 4].map((n) => ({
    src: `/images/04_o_que_fazemos/nosso_pao_mbolo_yetu/mbolo-yetu-galeria-0${n}.webp`,
    alt: `${dict.nossoPao.title} (${n})`,
  }));

  return (
    <div>
      <PageHero
        eyebrow={dict.nossoPao.eyebrow}
        title={dict.nossoPao.title}
        subtitle={dict.nossoPao.subtitle}
        image="/images/04_o_que_fazemos/nosso_pao_mbolo_yetu/banner-mbolo-yetu.webp"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href={l("/o-que-fazemos")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {dict.common.backToActions}
          </Link>

          <div className="space-y-5">
            {dict.nossoPao.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-base sm:text-lg text-ink-muted leading-[1.8]"
              >
                {p}
              </p>
            ))}
          </div>

          <blockquote className="my-8 border-l-2 border-terracotta pl-6 py-1">
            <p className="font-serif text-xl sm:text-2xl text-forest font-medium leading-relaxed">
              {dict.nossoPao.impactBanner}
            </p>
          </blockquote>

          <div className="pt-8 border-t border-sand-dark">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest tracking-[-0.015em]">
              {dict.nossoPao.needsTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-[1.8]">
              {dict.nossoPao.needsText}
            </p>
          </div>

          <div className="rounded-2xl bg-forest text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <h2 className="font-serif text-2xl font-semibold">
              {dict.nossoPao.ctaTitle}
            </h2>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE_LINKS.paypalDonate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors"
              >
                <Heart className="w-4 h-4 fill-current" />
                {dict.common.donateNow}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-forest-dark bg-white hover:bg-sand rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#16A34A]" />
                {dict.common.talkToUs}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest mb-8">
            {dict.nossoPao.galleryTitle}
          </h2>
          <ImageGalleryLightbox images={gallery} columns={2} />
        </div>
      </section>
    </div>
  );
}
