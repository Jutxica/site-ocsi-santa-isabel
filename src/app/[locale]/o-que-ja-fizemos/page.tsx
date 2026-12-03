import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function PastProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = loc === "en" ? cms.en : cms.pt;

  return (
    <div>
      <PageHero
        title={dict.pastProjects.title}
        subtitle={dict.pastProjects.subtitle}
        image="/images/05_o_que_ja_fizemos/banner-o-que-ja-fizemos.webp"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-14">
          <div className="border-t-2 border-terracotta pt-6">
            <h2 className="font-serif text-2xl font-semibold text-forest tracking-[-0.015em] mb-6">
              {dict.pastProjects.developedTitle}
            </h2>
            <ul className="divide-y divide-sand-dark border-t border-sand-dark">
              {dict.pastProjects.developed.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-sm sm:text-base text-ink-muted leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-forest pt-6">
            <h2 className="font-serif text-2xl font-semibold text-forest tracking-[-0.015em] mb-6">
              {dict.pastProjects.managedTitle}
            </h2>
            <ul className="divide-y divide-sand-dark border-t border-sand-dark">
              {dict.pastProjects.managed.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-sm sm:text-base text-ink-muted leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-terracotta pt-6">
            <h2 className="font-serif text-2xl font-semibold text-forest tracking-[-0.015em] mb-6">
              {dict.pastProjects.communityTitle}
            </h2>
            <ul className="divide-y divide-sand-dark border-t border-sand-dark">
              {dict.pastProjects.community.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-sm sm:text-base text-ink-muted leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mosaico Fotográfico de 30 Anos de Impacto */}
      <section className="py-16 sm:py-24 bg-white border-t border-sand-dark">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
              {loc === "pt"
                ? "30 anos de conquistas em imagens"
                : "30 years of impact in pictures"}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
              {loc === "pt"
                ? "Escolas erguidas, oficinas criadas e milhares de crianças acompanhadas graças à força da comunidade e dos nossos parceiros."
                : "Schools built, workshops launched, and thousands of children nurtured through community and partner solidarity."}
            </p>
          </div>

          <ImageGalleryLightbox
            columns={4}
            featuredFirst
            images={[
              {
                src: "/images/02_quem_somos/ocsi_e_historico/historico-04.webp",
                alt: "Histórico O.C.S.I.",
              },
              {
                src: "/images/02_quem_somos/ocsi_e_historico/historico-05.webp",
                alt: "Comunidade e projetos O.C.S.I.",
              },
              {
                src: "/images/04_o_que_fazemos/atividades/08-oficinas-de-costura.webp",
                alt: "Oficinas de Costura",
              },
              {
                src: "/images/04_o_que_fazemos/atividades/09-oficinas-de-sapataria.webp",
                alt: "Oficinas de Sapataria",
              },
              {
                src: "/images/04_o_que_fazemos/nossa_voz_coral/coral-galeria-01.webp",
                alt: "Coral Flor do Imbondeiro",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
