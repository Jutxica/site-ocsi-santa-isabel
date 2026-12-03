import Link from "next/link";
import { Heart, MessageCircle, ExternalLink, ArrowLeft } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import { SITE_LINKS, type Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function GivingGalaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = loc === "en" ? cms.en : cms.pt;
  const l = (path: string) => `/${loc}${path}`;

  const isPt = loc === "pt";

  const pillars = isPt
    ? [
        {
          title: "Nutrição & Horta Sustentável",
          description:
            "Um terreno anteriormente inutilizado ao lado da Casa da Criança — antigo depósito de resíduos — foi limpo e transformado numa horta e pomar sustentável com bananeiras, limoeiros e mangueiras. A campanha angaria apoio para sistemas de irrigação e armazenamento de água que garantam alimentos frescos o ano inteiro.",
          image: "/images/04_o_que_fazemos/nosso_pao_mbolo_yetu/banner-mbolo-yetu.webp",
        },
        {
          title: "Água & Infraestruturas",
          description:
            "Para superar a escassez histórica de água e reduzir a sobrelotação, os fundos destinam-se à perfuração e manutenção de um poço de água sustentável, à melhoria dos dormitórios, camas e colchões e à ampliação do berçário.",
          image: "/images/04_o_que_fazemos/casa_da_crianca/casa-da-crianca-principal.webp",
        },
        {
          title: "Educação & Formação Profissional",
          description:
            "Expansão dos programas de alfabetização, bolsas de estudo por mérito, ensino noturno comunitário e certificações profissionais, assegurando que cada jovem saia da Casa com autonomia e uma profissão digna.",
          image: "/images/04_o_que_fazemos/programa_educacao_flor_do_saber/flor-do-saber-foto-02.webp",
        },
      ]
    : [
        {
          title: "Nutrition & Sustainable Garden",
          description:
            "Previously unusable land next to the orphanage — once a dumping ground — has been cleared and turned into a thriving garden with banana, lemon, and mango trees. The campaign raises support for irrigation systems and water storage to keep fresh produce growing year-round.",
          image: "/images/04_o_que_fazemos/nosso_pao_mbolo_yetu/banner-mbolo-yetu.webp",
        },
        {
          title: "Water & Infrastructure",
          description:
            "To overcome historical water scarcity and overcrowding, funds support establishing a sustainable water well alongside upgraded dormitories, beds, mattresses, and an expanded nursery.",
          image: "/images/04_o_que_fazemos/casa_da_crianca/casa-da-crianca-principal.webp",
        },
        {
          title: "Education & Vocational Training",
          description:
            "Expanding literacy, merit-based scholarships, evening adult education, and vocational certifications so young people transition into adulthood with real skills and self-sufficiency.",
          image: "/images/04_o_que_fazemos/programa_educacao_flor_do_saber/flor-do-saber-foto-02.webp",
        },
      ];

  const communityHighlights = isPt
    ? [
        "Rede de escolas comunitárias com ensino diurno para crianças e ensino noturno para adultos.",
        "Creche de apoio diurno permitindo que mães trabalhadoras garantam o sustento das suas famílias.",
        "Projectos de microcrédito e apoio social a mulheres viúvas ou em situação de vulnerabilidade.",
        "Parcerias internacionais com a Câmara de Comércio Angola–Suíça, USAID/Winrock, empresas e voluntários.",
      ]
    : [
        "Community school network offering daytime schooling for children and evening classes for adults.",
        "Daycare and maternal support enabling working mothers to provide for their families.",
        "Micro-credit and social empowerment initiatives for widowed and vulnerable women.",
        "International collaborations with the Angola-Swiss Chamber of Commerce, USAID/Winrock, corporate donors, and volunteers.",
      ];

  return (
    <div>
      <PageHero
        title={isPt ? "Gala Solidária — Giving Gala 2026" : "Giving Gala 2026"}
        subtitle={
          isPt
            ? "Juntando benfeitores, empresas e amigos de Angola para financiar água, nutrição, infraestruturas e educação na O.C.S.I."
            : "Uniting benefactors, corporate partners, and friends of Angola to fund clean water, nutrition, facilities, and education at O.C.S.I."
        }
        image="/images/06_parcerias_e_voluntariado/banner-parcerias.webp"
      />

      {/* Intro + 3 Priority Pillars */}
      <section className="py-16 sm:py-24 bg-sand">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Link
              href={l("/o-que-fazemos")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {dict.nav.actions}
            </Link>
          </div>

          <div className="max-w-[68ch] mb-14 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
              {isPt
                ? "Os 3 grandes objetivos da campanha"
                : "Three priority pillars of the campaign"}
            </h2>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {isPt
                ? "A Gala Solidária (Giving Gala) mobiliza a comunidade local e internacional em torno de investimentos estruturais que trazem autonomia duradoura à Casa da Criança Santa Isabel e às comunidades vizinhas."
                : "The annual Giving Gala brings together local and international supporters around structural investments that build lasting self-sufficiency for Casa da Criança Santa Isabel and neighboring communities."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="bg-white rounded-2xl overflow-hidden border border-sand-dark flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-sand-dark">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="font-serif text-2xl font-semibold text-forest">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact & Gallery */}
      <section className="py-16 sm:py-24 bg-white border-y border-sand-dark">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl font-semibold text-forest tracking-[-0.02em]">
                {isPt
                  ? "Impacto que vai além dos muros da Casa"
                  : "Impact reaching beyond our walls"}
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                {isPt
                  ? "Cada edição da Giving Gala reforça também as iniciativas comunitárias da O.C.S.I. em Viana e no Cazenga."
                  : "Every edition of the Giving Gala also strengthens O.C.S.I.'s wider community programs in Viana and Cazenga."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="divide-y divide-sand-dark border-y border-sand-dark">
                {communityHighlights.map((item) => (
                  <li
                    key={item}
                    className="py-4 text-sm sm:text-base text-ink leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ImageGalleryLightbox
            columns={4}
            featuredFirst
            images={[
              {
                src: "/images/06_parcerias_e_voluntariado/atividades_parceiros/parceiros-atividade-01.webp",
                alt: "Giving Gala & Parceiros",
              },
              {
                src: "/images/06_parcerias_e_voluntariado/atividades_parceiros/parceiros-atividade-02.webp",
                alt: "Apoio comunitário O.C.S.I.",
              },
              {
                src: "/images/06_parcerias_e_voluntariado/voluntariado/voluntariado-03.webp",
                alt: "Voluntários na Casa da Criança",
              },
              {
                src: "/images/06_parcerias_e_voluntariado/voluntariado/voluntariado-04.webp",
                alt: "Eventos solidários O.C.S.I.",
              },
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-sand">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-forest-dark text-white p-8 sm:p-12 text-center space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              {isPt
                ? "Participe ou patrocine a Giving Gala"
                : "Join or sponsor the Giving Gala"}
            </h2>
            <p className="max-w-[60ch] mx-auto text-base text-sage/90 leading-relaxed">
              {isPt
                ? "A sua empresa ou família pode contribuir diretamente para a construção de um futuro sustentável para estas crianças."
                : "Your company or family can directly help build a sustainable future for these children."}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                href={l("/doe-agora")}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors"
              >
                <Heart className="w-4 h-4 fill-current" />
                {dict.common.donateNow}
              </Link>
              <a
                href={SITE_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-forest-dark bg-white hover:bg-sand rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#16A34A]" />
                {dict.common.talkToUs}
              </a>
              <a
                href="https://www.ocsiangola.org/giving-gala/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/30 hover:bg-white/12 rounded-full transition-colors"
              >
                ocsiangola.org/giving-gala
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
