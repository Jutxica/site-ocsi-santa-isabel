import Link from "next/link";
import { Heart, MessageCircle, ArrowLeft } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import { SITE_LINKS, type Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { OrgChartInteractive } from "@/components/OrgChartInteractive";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function OrganogramaPage({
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
        eyebrow={dict.orgChart.eyebrow}
        title={dict.orgChart.title}
        subtitle={dict.orgChart.subtitle}
        image="/images/02_quem_somos/ocsi_e_historico/banner-ocsi-somos-todos-nos.webp"
      />

      <section className="py-16 sm:py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href={l("/quem-somos/equipe")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {dict.nav.aboutItems.team}
            </Link>
          </div>

          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {dict.orgChart.intro}
            </p>
          </div>

          <OrgChartInteractive
            locale={loc}
            dict={dict.orgChart}
            learnMoreLabel={dict.common.learnMore}
          />
        </div>
      </section>

      {/* Visual Story: Os rostos por trás de cada setor */}
      <section className="py-16 sm:py-20 bg-white border-t border-sand-dark">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
              {loc === "pt"
                ? "Os rostos por trás de cada setor"
                : "The faces behind every department"}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
              {loc === "pt"
                ? "Por trás de cada coordenação, escola e setor de apoio estão crianças, jovens educadores e colaboradores que dão vida à O.C.S.I. todos os dias."
                : "Behind every coordinator, school, and support team are children, young educators, and staff bringing O.C.S.I. to life every day."}
            </p>
          </div>

          <ImageGalleryLightbox
            columns={4}
            featuredFirst
            images={[
              {
                src: "/images/04_o_que_fazemos/casa_da_crianca/casa-da-crianca-principal.webp",
                alt: "Casa da Criança Santa Isabel",
                caption:
                  loc === "pt"
                    ? "Casa da Criança Santa Isabel — Acolhimento 24h"
                    : "Casa da Criança Santa Isabel — 24/7 Care",
              },
              {
                src: "/images/04_o_que_fazemos/programa_educacao_flor_do_saber/flor-do-saber-foto-01.webp",
                alt: "Escolas Flor do Saber",
                caption:
                  loc === "pt"
                    ? "Escolas Esperança & Camosse — Educação Básica"
                    : "Esperança & Camosse Schools — Primary Education",
              },
              {
                src: "/images/04_o_que_fazemos/nosso_pao_mbolo_yetu/mbolo-yetu-galeria-02.webp",
                alt: "Cozinha e Padaria",
                caption:
                  loc === "pt"
                    ? "Setores de Apoio & Padaria — Nutrição diária"
                    : "Support Services & Bakery — Daily nutrition",
              },
              {
                src: "/images/04_o_que_fazemos/atividades/04-atividades-desportivas.webp",
                alt: "Educadores e Desporto",
                caption:
                  loc === "pt"
                    ? "Educadores — Desporto, Música, Inglês e Informática"
                    : "Educators — Sports, Music, English & Computing",
              },
              {
                src: "/images/06_parcerias_e_voluntariado/atividades_parceiros/parceiros-atividade-01.webp",
                alt: "Relações Públicas e Parceiros",
                caption:
                  loc === "pt"
                    ? "Relações Públicas & Parceiros — Comunidade unida"
                    : "Public Relations & Partners — Community together",
              },
            ]}
          />
        </div>
      </section>

      {/* Benefactor CTA */}
      <section className="py-16 sm:py-20 bg-sand border-t border-sand-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-forest-dark text-white p-8 sm:p-12 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              {dict.orgChart.benefactorTitle}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-white/85 leading-relaxed">
              {dict.orgChart.benefactorText}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href={l("/doe-agora")}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full shadow-md transition-colors"
              >
                <Heart className="w-4 h-4 fill-current" />
                {dict.orgChart.benefactorCtaDonate}
              </Link>
              <a
                href={SITE_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-forest-dark bg-white hover:bg-sand rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#16A34A]" />
                {dict.orgChart.benefactorCtaContact}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
