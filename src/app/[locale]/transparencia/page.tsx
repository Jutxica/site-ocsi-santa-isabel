import Link from "next/link";
import { ArrowRight, ExternalLink, Download } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";

export default async function TransparencyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const SITE_LINKS = cms.settings.siteLinks;
  const docs = cms.transparencyDocs.filter((d) => Boolean(d.url));
  const l = (path: string) => `/${loc}${path}`;

  const pillars =
    loc === "pt"
      ? [
          "Educação e Prevenção",
          "Cuidado e Apoio Psicossocial Infantil",
          "Cultura e Desenvolvimento Comunitário",
          "Investigação e Advocacia",
          "Sustentabilidade e Angariação de Fundos",
        ]
      : [
          "Education & Prevention",
          "Child Trauma & Psychosocial Care",
          "Culture & Community Development",
          "Research & Advocacy",
          "Sustainability & Fundraising",
        ];

  return (
    <div>
      <PageHero
        title={dict.transparency.title}
        subtitle={dict.transparency.subtitle}
        image="/images/05_o_que_ja_fizemos/banner-o-que-ja-fizemos.webp"
        compact
      />

      <section className="py-16 sm:py-24 2xl:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Editorial intro column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em] leading-tight">
                {dict.transparency.heading}
              </h2>
              <p className="text-base sm:text-lg text-ink-muted leading-[1.75] max-w-[50ch]">
                {dict.transparency.description}
              </p>
              <div className="h-px w-16 bg-terracotta" />
              <div className="pt-2 space-y-4">
                <p className="text-sm text-ink-muted leading-relaxed">
                  {dict.transparency.contactNote}
                </p>
                <Link
                  href={l("/contactos")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-full transition-colors"
                >
                  {dict.nav.contact}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Open editorial right column */}
            <div className="lg:col-span-7 space-y-12">
              {docs.length > 0 && (
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-forest mb-4">
                    {loc === "pt"
                      ? "Documentos disponíveis (PDF)"
                      : "Available reports & documents (PDF)"}
                  </h3>
                  <ul className="divide-y divide-sand-dark border-y border-sand-dark">
                    {docs.map((doc) => (
                      <li
                        key={doc.id}
                        className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-base font-semibold text-ink">
                            {loc === "pt" ? doc.titlePt : doc.titleEn}
                          </p>
                          <p className="text-xs text-ink-muted tabular-nums mt-0.5">
                            {doc.year}
                          </p>
                        </div>
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-forest bg-sage hover:bg-sage-mid/35 rounded-full shrink-0 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {loc === "pt" ? "Descarregar PDF" : "Download PDF"}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-forest mb-4">
                  {loc === "pt"
                    ? "Compromissos de prestação de contas"
                    : "Accountability commitments"}
                </h3>
                <ol className="divide-y divide-sand-dark border-y border-sand-dark">
                  {dict.transparency.items.map((item, idx) => (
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

              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-forest mb-5">
                  {loc === "pt"
                    ? "Pilares de aplicação dos recursos"
                    : "How resources are allocated"}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-base text-ink-muted">
                  {pillars.map((pillar) => (
                    <li key={pillar} className="flex items-baseline gap-2.5">
                      <span className="text-terracotta font-semibold">—</span>
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-l-2 border-forest pl-6 py-1 space-y-3">
                <h3 className="font-serif text-xl font-semibold text-forest">
                  {loc === "pt"
                    ? "Transparência Internacional — Sister Domingas & Friends Foundation"
                    : "International Transparency — Sister Domingas & Friends Foundation"}
                </h3>
                <p className="text-base text-ink-muted leading-relaxed">
                  {loc === "pt"
                    ? "A nossa parceira nos Estados Unidos (501(c)(3)) publica demonstrações financeiras e atualizações de projectos diretamente em sisterdomingas.org."
                    : "Our U.S.-registered 501(c)(3) partner publishes financial statements and ongoing project updates directly on sisterdomingas.org."}
                </p>
                <a
                  href={SITE_LINKS.sisterDomingas}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark transition-colors"
                >
                  sisterdomingas.org
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
