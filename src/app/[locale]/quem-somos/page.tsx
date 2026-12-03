import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const SITE_LINKS = cms.settings.siteLinks;
  const l = (path: string) => `/${loc}${path}`;

  const subpages = [
    {
      title: dict.about.historyTitle,
      description: dict.about.historyHighlight,
      href: l("/quem-somos/historico"),
      image: "/images/02_quem_somos/ocsi_e_historico/historico-01.webp",
    },
    {
      title: dict.about.groupsTitle,
      description: dict.about.groupsIntro[0],
      href: l("/quem-somos/grupos"),
      image: "/images/04_o_que_fazemos/casa_da_crianca/casa-da-crianca-principal.webp",
    },
    {
      title: dict.about.teamTitle,
      description: dict.about.teamIntro[0],
      href: l("/quem-somos/equipe"),
      image: "/images/04_o_que_fazemos/quem_ajuda_e_ajudado/quem-ajuda-galeria-01.webp",
    },
    {
      title: dict.orgChart.title,
      description: dict.orgChart.subtitle,
      href: l("/organograma"),
      image: "/images/04_o_que_fazemos/programa_educacao_flor_do_saber/flor-do-saber-foto-02.webp",
    },
    {
      title: dict.manaTiti.title,
      description: dict.manaTiti.subtitle,
      href: l("/mana-titi"),
      image: "/images/03_mana_titi/banner-mana-titi.webp",
    },
  ];

  return (
    <div>
      <PageHero
        title={dict.about.title}
        subtitle={dict.about.subtitle}
        image="/images/02_quem_somos/ocsi_e_historico/banner-ocsi-somos-todos-nos.webp"
      />

      {/* OCSI Somos Todos Nós + Vídeo + Missão e Valores */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-5 max-w-[65ch]">
              {dict.about.introParagraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-base sm:text-lg text-ink-muted leading-[1.75]"
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5">
              <YouTubeEmbed
                videoId={SITE_LINKS.youtubeInstitutionalId}
                title={dict.home.videoLabel}
                poster="/images/01_home/thumb-video-institucional.webp"
              />
            </div>
          </div>

          {/* Missão & Valores — aberto, sem caixas */}
          <div className="mt-16 pt-14 border-t border-sand-dark grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <div className="h-px w-10 bg-terracotta mb-4" />
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest tracking-[-0.015em]">
                {dict.about.missionTitle}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-ink-muted leading-[1.75] max-w-[54ch]">
                {dict.about.missionText}
              </p>
            </div>
            <div>
              <div className="h-px w-10 bg-terracotta mb-4" />
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest tracking-[-0.015em]">
                {dict.about.valuesTitle}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-ink-muted leading-[1.75] max-w-[54ch]">
                {dict.about.valuesText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Quem Somos — Links para cada página dedicada */}
      <section className="py-16 sm:py-24 bg-white border-t border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em] mb-10">
            {dict.nav.about}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subpages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-sand/70 hover:bg-sand rounded-2xl overflow-hidden border border-sand-dark transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-sand-dark">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-forest group-hover:text-terracotta transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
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
