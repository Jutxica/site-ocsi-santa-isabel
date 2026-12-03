import Link from "next/link";
import { ArrowLeft, ArrowRight, Heart, ExternalLink } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";

export default async function GroupsPage({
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
        title={dict.about.groupsTitle}
        subtitle={dict.about.groupsEyebrow}
        image="/images/04_o_que_fazemos/casa_da_crianca/casa-da-crianca-principal.webp"
      />

      <section className="py-16 sm:py-24 bg-sand">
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

          <div className="max-w-[68ch] mb-12 space-y-4">
            {dict.about.groupsIntro.map((p, i) => (
              <p
                key={i}
                className="text-base sm:text-lg text-ink-muted leading-relaxed"
              >
                {p}
              </p>
            ))}
            <div className="pt-1">
              <Link
                href={l("/o-que-fazemos/quem-ajuda-e-ajudado")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:text-terracotta-dark"
              >
                {dict.about.groupsLinkText}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dict.about.groups.map((group) => (
              <article
                key={group.name}
                className="bg-white rounded-2xl border border-sand-dark p-6 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-20 h-20 rounded-xl flex items-center justify-center p-2 shrink-0"
                    style={{ backgroundColor: group.color }}
                  >
                    <img
                      src={group.image}
                      alt={group.name}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-forest">
                      {group.name}
                    </h2>
                    <p className="text-xs font-semibold text-earth mt-0.5">
                      {group.age}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-ink/20 shrink-0"
                        style={{ backgroundColor: group.colorDot }}
                      />
                      <span>
                        {loc === "pt" ? "Cor do grupo:" : "Group color:"}{" "}
                        <strong className="text-ink">{group.colorName}</strong>
                      </span>
                    </p>
                  </div>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {group.description}
                </p>
              </article>
            ))}
          </div>

          {/* Sponsorship / Meet the Children CTA */}
          <div className="mt-12 rounded-2xl bg-forest-dark text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.015em]">
                {loc === "pt"
                  ? "Ajude a cuidar de cada grupo"
                  : "Help care for every group"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-sage/90 leading-relaxed">
                {loc === "pt"
                  ? "Do berçário Anjinhos às jovens universitárias do Grupo Auroras, cada contributo garante alimentação, saúde, escola e futuro digno."
                  : "From the Anjinhos nursery to young women in college in the Auroras group, every gift provides nutrition, healthcare, schooling, and a dignified future."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={l("/doe-agora")}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors"
              >
                <Heart className="w-4 h-4 fill-current" />
                {dict.common.donateNow}
              </Link>
              <a
                href="https://sisterdomingas.org/meet-the-children/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/12 rounded-full transition-colors"
              >
                Meet the Children
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Next page link */}
          <div className="mt-14 pt-8 border-t border-sand-dark flex flex-wrap items-center justify-between gap-4">
            <Link
              href={l("/quem-somos/historico")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {dict.nav.aboutItems.history}
            </Link>
            <Link
              href={l("/quem-somos/equipe")}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-full transition-colors"
            >
              {dict.nav.aboutItems.team}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
