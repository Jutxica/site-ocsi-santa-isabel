import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";

export default async function CicPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const l = (path: string) => `/${loc}${path}`;

  return (
    <div>
      <PageHero
        eyebrow={dict.cic.programBadge}
        title={dict.cic.title}
        image="/images/04_o_que_fazemos/cic_centro_infantil/cic-imagem-ilustrativa.webp"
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
            {dict.cic.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base sm:text-lg text-ink-muted leading-[1.8]"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="pt-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest tracking-[-0.015em] mb-5">
              {dict.cic.pillarsTitle}
            </h2>
            <ol className="divide-y divide-sand-dark border-y border-sand-dark">
              {dict.cic.pillars.map((item, idx) => (
                <li
                  key={item}
                  className="py-5 flex items-baseline gap-5"
                >
                  <span className="font-serif text-lg sm:text-xl font-medium text-terracotta/85 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base sm:text-lg text-ink leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <figure className="pt-2">
            <img
              src="/images/04_o_que_fazemos/cic_centro_infantil/cic-imagem-ilustrativa.webp"
              alt={dict.cic.title}
              className="w-full aspect-[16/9] object-cover rounded-xl"
            />
            <figcaption className="mt-2.5 text-xs text-ink-muted">
              * {dict.common.illustrativeImage}
            </figcaption>
          </figure>

          <p className="border-l-2 border-forest pl-5 py-1 text-base sm:text-lg text-ink-muted leading-[1.75]">
            {dict.cic.closingNote}
          </p>
        </div>
      </section>
    </div>
  );
}
