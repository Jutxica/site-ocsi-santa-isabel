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

      <section className="py-16 sm:py-24 2xl:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Editorial intro column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em] leading-tight">
                {dict.awards.heading}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-ink-muted leading-relaxed max-w-[52ch]">
                {dict.awards.description}
              </p>
              <div className="mt-8 h-px w-16 bg-terracotta" />
            </div>

            {/* Open, box-free numbered honors list */}
            <ol className="lg:col-span-7 divide-y divide-sand-dark border-t border-b border-sand-dark">
              {dict.awards.highlights.map((item, idx) => (
                <li
                  key={item + idx}
                  className="py-6 sm:py-8 flex items-baseline gap-5 sm:gap-7"
                >
                  <span className="font-serif text-xl sm:text-2xl font-medium text-terracotta/85 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base sm:text-lg text-ink leading-relaxed">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
