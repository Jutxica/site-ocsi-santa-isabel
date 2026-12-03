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

      <section className="py-16 sm:py-24 bg-sand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-12 border border-sand-dark space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-earth">
                {dict.transparency.statusBadge}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest tracking-[-0.02em]">
                {dict.transparency.heading}
              </h2>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-[65ch]">
                {dict.transparency.description}
              </p>
            </div>

            {docs.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-semibold text-forest">
                  {loc === "pt"
                    ? "Documentos disponíveis para download (PDF)"
                    : "Available reports & documents (PDF)"}
                </h3>
                <ul className="divide-y divide-sand-dark border-y border-sand-dark">
                  {docs.map((doc) => (
                    <li
                      key={doc.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-ink">
                          {loc === "pt" ? doc.titlePt : doc.titleEn}
                        </p>
                        <p className="text-xs text-ink-muted tabular-nums">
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

            <ul className="divide-y divide-sand-dark border-y border-sand-dark">
              {dict.transparency.items.map((item) => (
                <li
                  key={item}
                  className="py-4 text-sm sm:text-base font-medium text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>

            {/* Pilares de aplicação de recursos */}
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-semibold text-forest">
                {loc === "pt"
                  ? "Pilares de aplicação dos recursos"
                  : "How resources are allocated"}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:text-base text-ink-muted">
                {pillars.map((pillar) => (
                  <li key={pillar} className="flex items-baseline gap-2.5">
                    <span className="text-terracotta font-semibold">—</span>
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* International 501(c)(3) Transparency link */}
            <div className="rounded-xl bg-sage/55 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-forest-dark">
                  {loc === "pt"
                    ? "Transparência Internacional — Sister Domingas & Friends Foundation"
                    : "International Transparency — Sister Domingas & Friends Foundation"}
                </h3>
                <p className="mt-1 text-sm text-forest-dark/85 leading-relaxed">
                  {loc === "pt"
                    ? "A nossa parceira nos Estados Unidos (501(c)(3)) publica demonstrações financeiras e atualizações de projectos diretamente em sisterdomingas.org."
                    : "Our U.S.-registered 501(c)(3) partner publishes financial statements and ongoing project updates directly on sisterdomingas.org."}
                </p>
              </div>
              <a
                href={SITE_LINKS.sisterDomingas}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-full shrink-0 transition-colors"
              >
                sisterdomingas.org
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-4 border-t border-sand-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-ink-muted">
                {dict.transparency.contactNote}
              </p>
              <Link
                href={l("/contactos")}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-full shrink-0 transition-colors"
              >
                {dict.nav.contact}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
