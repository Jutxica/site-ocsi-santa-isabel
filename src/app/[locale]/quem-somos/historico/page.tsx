import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function HistoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const l = (path: string) => `/${loc}${path}`;

  const historyImages = [1, 2, 3, 4, 5, 6].map((n) => ({
    src: `/images/02_quem_somos/ocsi_e_historico/historico-0${n}.webp`,
    alt: `${dict.about.historyTitle} ${n}`,
  }));

  return (
    <div>
      <PageHero
        title={dict.about.historyTitle}
        subtitle={dict.about.historyEyebrow}
        image="/images/02_quem_somos/ocsi_e_historico/historico-01.webp"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Link
              href={l("/quem-somos")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {dict.nav.aboutItems.ocsi}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-16 items-start">
            <div className="lg:col-span-7 space-y-5 max-w-[65ch]">
              {dict.about.historyParagraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-base sm:text-lg text-ink-muted leading-[1.75]"
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <blockquote className="border-l-2 border-terracotta pl-6 py-1">
                <p className="font-serif text-xl sm:text-2xl font-medium text-forest leading-relaxed">
                  {dict.about.historyHighlight}
                </p>
              </blockquote>
            </div>
          </div>

          <ImageGalleryLightbox images={historyImages} columns={3} featuredFirst />

          {/* Next page link */}
          <div className="mt-14 pt-8 border-t border-sand-dark flex flex-wrap items-center justify-between gap-4">
            <Link
              href={l("/mana-titi")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
            >
              {dict.nav.aboutItems.manaTiti}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={l("/quem-somos/grupos")}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-full transition-colors"
            >
              {dict.nav.aboutItems.groups}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
