import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";

export default async function FlorDoSaberPage({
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

  const gallery = [
    {
      src: "/images/04_o_que_fazemos/programa_educacao_flor_do_saber/flor-do-saber-foto-01.webp",
      alt: `${dict.florDoSaber.title} 1`,
    },
    {
      src: "/images/04_o_que_fazemos/programa_educacao_flor_do_saber/flor-do-saber-foto-02.webp",
      alt: `${dict.florDoSaber.title} 2`,
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow={dict.florDoSaber.programBadge}
        title={dict.florDoSaber.title}
        image="/images/04_o_que_fazemos/programa_educacao_flor_do_saber/flor-do-saber-foto-02.webp"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            href={l("/o-que-fazemos")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {dict.common.backToActions}
          </Link>

          <p className="text-lg sm:text-xl text-ink leading-[1.75] max-w-[65ch]">
            {dict.florDoSaber.intro}
          </p>

          <div className="divide-y divide-sand-dark border-y border-sand-dark">
            {dict.florDoSaber.initiatives.map((item) => (
              <div
                key={item.title}
                className="py-8 flex flex-col sm:flex-row items-start gap-6"
              >
                <div className="w-14 h-14 rounded-xl bg-sage/55 flex items-center justify-center p-2.5 shrink-0">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="max-w-[62ch]">
                  <h2 className="font-serif text-2xl font-semibold text-forest tracking-[-0.015em]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-base text-ink-muted leading-[1.8]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/* Vídeo oficial do Projecto de Salas de Formação Profissional */}
          <div className="pt-4 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
              {loc === "pt"
                ? "Projecto de construção de salas de formação profissional"
                : "Vocational Training Classrooms Construction Project"}
            </h2>
            <YouTubeEmbed
              videoId={SITE_LINKS.youtubeTrainingRoomsId}
              title={
                loc === "pt"
                  ? "Projecto de construção de salas de formação profissionais — O.C.S.I."
                  : "Vocational Training Classrooms Project — O.C.S.I."
              }
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-sand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest mb-8">
            {dict.florDoSaber.galleryTitle}
          </h2>
          <ImageGalleryLightbox images={gallery} columns={2} />
        </div>
      </section>
    </div>
  );
}
