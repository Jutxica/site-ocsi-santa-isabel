import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";

export default async function ActionsOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = loc === "en" ? cms.en : cms.pt;
  const l = (path: string) => `/${loc}${path}`;

  return (
    <div>
      <PageHero
        eyebrow={dict.actions.programsLabel}
        title={dict.actions.title}
        subtitle={dict.actions.subtitle}
        image="/images/04_o_que_fazemos/visao_geral/banner-o-que-fazemos.webp"
      />

      <section className="py-16 sm:py-20 bg-sand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
            {dict.actions.intro}
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-16">
          {dict.actions.programs.map((program) => (
            <div key={program.name} className="space-y-6">
              <div className="pb-4 border-b border-sand-dark">
                <h2 className="font-serif text-3xl font-semibold text-forest tracking-[-0.02em]">
                  {program.name}
                </h2>
                <p className="text-base text-ink-muted mt-1.5 max-w-[65ch]">
                  {program.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {program.projects.map((proj) => (
                  <Link
                    key={proj.href}
                    href={l(proj.href)}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-sand-dark">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-serif text-xl font-semibold text-forest group-hover:text-terracotta transition-colors">
                        {proj.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">
                        {proj.summary}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
                        {dict.common.learnMore}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Iniciativas Especiais (Nossa Voz & Nosso Pão) */}
      <section className="py-16 sm:py-20 bg-white border-t border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-forest mb-8">
            {dict.actions.specialInitiativesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dict.actions.specialInitiatives.map((init) => (
              <Link
                key={init.href}
                href={l(init.href)}
                className="group bg-sand rounded-2xl overflow-hidden border border-sand-dark transition-colors hover:bg-sand-dark/40 flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={init.image}
                    alt={init.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <p className="text-xs font-bold uppercase tracking-widest text-terracotta">
                    {init.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-forest group-hover:text-terracotta transition-colors">
                    {init.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed flex-1">
                    {init.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
                    {dict.common.learnMore}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
