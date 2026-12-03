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

          {/* Intro + Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7 space-y-4 max-w-[64ch]">
              {dict.about.teamIntro.map((p, i) => (
                <p
                  key={i}
                  className="text-base sm:text-lg text-ink-muted leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {dict.about.teamStats.map((st) => (
                <div
                  key={st.label}
                  className="bg-sand rounded-2xl p-5 border border-sand-dark text-center"
                >
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-forest tabular-nums">
                    {st.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dict.about.teamMembers.map((member) => (
              <article
                key={member.name}
                className="bg-sand/75 hover:bg-sand rounded-2xl p-7 sm:p-8 border border-sand-dark transition-colors flex flex-col sm:flex-row items-center sm:items-start gap-6"
              >
                <div className="shrink-0">
                  {member.image ? (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-white border border-sand-dark">
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="w-full h-full rounded-full object-cover bg-white"
                      />
                    </div>
                  ) : (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-forest text-white flex items-center justify-center">
                      <span className="font-serif text-3xl font-semibold tracking-wider">
                        {member.initials}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 text-center sm:text-left space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-earth">
                    {member.role}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-forest">
                    {member.name}
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {member.bio}
                  </p>
                  {member.quote && (
                    <blockquote className="mt-3 pt-3 border-t border-sand-dark text-left">
                      <p className="text-sm italic font-medium text-forest leading-relaxed">
                        {member.quote}
                      </p>
                    </blockquote>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* CTA Banner to Interactive Org Chart Page */}
          <div className="mt-12 rounded-2xl bg-forest-dark text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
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
