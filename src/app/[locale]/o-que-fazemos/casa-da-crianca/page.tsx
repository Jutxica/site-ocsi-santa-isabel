import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function CasaDaCriancaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const l = (path: string) => `/${loc}${path}`;

  const activityGallery = dict.casaDaCrianca.activities.map((a) => ({
    src: a.image,
    alt: a.title,
    caption: `${a.title} — ${a.description}`,
  }));

  return (
    <div>
      <PageHero
        eyebrow={dict.casaDaCrianca.programBadge}
        title={dict.casaDaCrianca.title}
        image="/images/04_o_que_fazemos/casa_da_crianca/casa-da-crianca-principal.webp"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            href={l("/o-que-fazemos")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {dict.common.backToActions}
          </Link>

          <p className="text-lg sm:text-xl text-ink leading-[1.75] max-w-[65ch]">
            {dict.casaDaCrianca.intro}
          </p>

          <div className="border-y border-sand-dark py-8 sm:py-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest tracking-[-0.015em] mb-6">
              {dict.casaDaCrianca.measuresTitle}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3.5">
              {dict.casaDaCrianca.measures.map((m) => (
                <li key={m} className="flex items-baseline gap-3 text-base text-ink-muted leading-relaxed">
                  <span className="text-terracotta font-semibold">—</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-base sm:text-lg text-ink-muted leading-[1.8] max-w-[65ch]">
            {dict.casaDaCrianca.dailyLife}
          </p>
        </div>
      </section>

      {/* As 10 Atividades */}
      <section className="py-16 sm:py-24 bg-sand border-t border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
              {dict.casaDaCrianca.activitiesTitle}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ink-muted leading-relaxed">
              {dict.casaDaCrianca.activitiesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-14">
            {dict.casaDaCrianca.activities.map((act) => (
              <article
                key={act.title}
                className="bg-sand rounded-2xl overflow-hidden border border-sand-dark flex flex-col sm:flex-row"
              >
                <div className="sm:w-52 shrink-0 aspect-[4/3] sm:aspect-auto">
                  <img
                    src={act.image}
                    alt={act.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-forest">
                      {act.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      {act.description}
                    </p>
                  </div>
                  {act.linkHref && act.linkLabel && (
                    <Link
                      href={l(act.linkHref)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta hover:text-terracotta-dark"
                    >
                      {act.linkLabel}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          <ImageGalleryLightbox images={activityGallery} columns={4} />
        </div>
      </section>
    </div>
  );
}
