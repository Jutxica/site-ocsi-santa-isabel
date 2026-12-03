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

      <section className="py-16 sm:py-20 bg-sand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href={l("/o-que-fazemos")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta"
          >
            <ArrowLeft className="w-4 h-4" />
            {dict.common.backToActions}
          </Link>

          {dict.cic.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg text-ink-muted leading-relaxed"
            >
              {p}
            </p>
          ))}

          <div className="bg-white rounded-2xl p-8 border border-sand-dark">
            <h2 className="font-serif text-2xl font-semibold text-forest mb-5">
              {dict.cic.pillarsTitle}
            </h2>
            <ul className="divide-y divide-sand-dark border-t border-sand-dark">
              {dict.cic.pillars.map((item) => (
                <li
                  key={item}
                  className="py-3 text-sm sm:text-base text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-sand-dark bg-white">
            <img
              src="/images/04_o_que_fazemos/cic_centro_infantil/cic-imagem-ilustrativa.webp"
              alt={dict.cic.title}
              className="w-full aspect-[16/9] object-cover"
            />
            <figcaption className="px-4 py-2.5 text-xs text-ink-muted">
              * {dict.common.illustrativeImage}
            </figcaption>
          </figure>

          <p className="text-base text-ink-muted leading-relaxed bg-sage/50 rounded-2xl p-6 border border-sage-mid/30">
            {dict.cic.closingNote}
          </p>
        </div>
      </section>
    </div>
  );
}
