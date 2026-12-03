import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";

export default async function TeamPage({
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
        title={dict.about.teamTitle}
        subtitle={dict.about.teamEyebrow}
        image="/images/02_quem_somos/ocsi_e_historico/banner-ocsi-somos-todos-nos.webp"
      />

      {/* Intro & Team Numbers — open editorial layout, zero boxes */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Link
              href={l("/quem-somos")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {dict.nav.aboutItems.ocsi}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-5 max-w-[62ch]">
              {dict.about.teamIntro.map((p, i) => (
                <p
                  key={i}
                  className="text-base sm:text-lg text-ink-muted leading-[1.8]"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-x-8 gap-y-7 pt-2">
              {dict.about.teamStats.map((st) => (
                <div
                  key={st.label}
                  className="border-t border-sand-dark pt-4"
                >
                  <p className="font-serif text-3xl sm:text-4xl font-semibold text-forest tabular-nums leading-none">
                    {st.value}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-snug">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Leadership Portraits — zero cards, zero harsh circles */}
          <div className="mt-20 pt-16 border-t border-sand-dark">
            <div className="max-w-2xl mb-12">
              <div className="h-px w-12 bg-terracotta mb-4" />
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
                {loc === "pt"
                  ? "Coordenação & Gestão Diária"
                  : "Coordination & Daily Leadership"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
              {dict.about.teamMembers.map((member) => (
                <article
                  key={member.name}
                  className="flex flex-col sm:flex-row items-start gap-6 sm:gap-7 pb-10 border-b border-sand-dark"
                >
                  {/* Clean 1:1 circular portrait matching source photography */}
                  <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden shrink-0">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-sand border border-sand-dark rounded-full">
                        <span className="font-serif text-4xl font-medium text-forest/70 tracking-wider">
                          {member.initials}
                        </span>
                        <span className="mt-2 h-px w-7 bg-terracotta/65" />
                      </div>
                    )}
                  </div>

                  {/* Open editorial typography — zero boxes */}
                  <div className="flex-1 min-w-0 pt-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                      {member.role}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-forest leading-snug">
                      {member.name}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-ink-muted leading-[1.75]">
                      {member.bio}
                    </p>
                    {member.quote && (
                      <blockquote className="mt-4 border-l-2 border-terracotta pl-3.5">
                        <p className="font-serif text-sm sm:text-base italic text-forest leading-relaxed">
                          {member.quote}
                        </p>
                      </blockquote>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* CTA Banner to Interactive Org Chart Page */}
          <div className="mt-20 rounded-2xl bg-forest-dark text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.015em]">
                {dict.about.orgChartBannerTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-sage/90 leading-relaxed">
                {dict.about.orgChartBannerDesc}
              </p>
            </div>
            <Link
              href={l("/organograma")}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors shrink-0"
            >
              {dict.about.orgChartBannerCta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
