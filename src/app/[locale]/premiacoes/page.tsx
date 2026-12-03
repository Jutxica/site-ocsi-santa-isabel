import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";

export default async function AwardsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];

  return (
    <div>
      <PageHero
        title={dict.awards.title}
        subtitle={dict.awards.subtitle}
        image="/images/03_mana_titi/banner-mana-titi.webp"
        compact
      />

      <section className="py-16 sm:py-24 bg-sand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-12 border border-sand-dark space-y-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-earth">
              {dict.awards.statusBadge}
            </p>

            <h2 className="font-serif text-3xl font-semibold text-forest tracking-[-0.02em]">
              {dict.awards.heading}
            </h2>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-[65ch]">
              {dict.awards.description}
            </p>

            <ul className="space-y-3 pt-2">
              {dict.awards.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 p-4 rounded-xl bg-sand border border-sand-dark text-sm sm:text-base text-ink"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
