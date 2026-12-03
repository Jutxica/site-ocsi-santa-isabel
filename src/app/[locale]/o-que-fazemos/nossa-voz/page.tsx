import Link from "next/link";
import { ArrowLeft, MessageCircle, ExternalLink } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function NossaVozPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const SITE_LINKS = cms.settings.siteLinks;
  const YOUTUBE_CORAL_SONGS = cms.coralSongs;
  const YOUTUBE_CORAL_INTERVIEWS = cms.coralInterviews;
  const l = (path: string) => `/${loc}${path}`;

  const gallery = [1, 2, 3, 4].map((n) => ({
    src: `/images/04_o_que_fazemos/nossa_voz_coral/coral-galeria-0${n}.webp`,
    alt: `${dict.nossaVoz.title} (${n})`,
  }));

  return (
    <div>
      <PageHero
        eyebrow={dict.nossaVoz.eyebrow}
        title={dict.nossaVoz.title}
        image="/images/04_o_que_fazemos/nossa_voz_coral/banner-coral-flor-do-imbondeiro.webp"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href={l("/o-que-fazemos")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {dict.common.backToActions}
          </Link>

          {dict.nossaVoz.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-base sm:text-lg text-ink-muted leading-[1.8]"
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Vídeos do Coral */}
      <section className="py-16 bg-sand border-y border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-forest">
                {dict.nossaVoz.videosTitle}
              </h2>
              <p className="mt-2 text-base text-ink-muted">
                {dict.nossaVoz.videosSubtitle}
              </p>
            </div>
            <a
              href={SITE_LINKS.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full shrink-0 transition-colors"
            >
              {dict.common.visitYoutube}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Destaques principais (2 colunas) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {YOUTUBE_CORAL_SONGS.slice(0, 2).map((video) => (
              <YouTubeEmbed
                key={video.id}
                videoId={video.id}
                title={loc === "pt" ? video.titlePt : video.titleEn}
                poster={video.poster}
              />
            ))}
          </div>

          {/* Demais canções oficiais do canal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {YOUTUBE_CORAL_SONGS.slice(2).map((video) => (
              <YouTubeEmbed
                key={video.id}
                videoId={video.id}
                title={loc === "pt" ? video.titlePt : video.titleEn}
              />
            ))}
          </div>

          {/* Entrevistas & Testemunhos */}
          <div className="mt-14 pt-12 border-t border-sand-dark">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest mb-2">
              {loc === "pt"
                ? "Entrevistas e histórias por trás das canções"
                : "Interviews & stories behind the songs"}
            </h3>
            <p className="text-base text-ink-muted mb-8">
              {loc === "pt"
                ? "Ouça a Irmã Domingas e os jovens do Coral partilharem a inspiração por trás de cada composição."
                : "Hear Sister Domingas and the Choir's young singers share the inspiration behind each song."}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {YOUTUBE_CORAL_INTERVIEWS.map((video) => (
                <YouTubeEmbed
                  key={video.id}
                  videoId={video.id}
                  title={loc === "pt" ? video.titlePt : video.titleEn}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Apoio + Galeria */}
      <section className="py-16 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl bg-forest text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                {dict.nossaVoz.supportTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed">
                {dict.nossaVoz.supportText}
              </p>
            </div>
            <a
              href={SITE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-forest-dark bg-white hover:bg-sand rounded-full shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#16A34A]" />
              {dict.common.talkToUs}
            </a>
          </div>

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest mb-6">
              {dict.nossaVoz.galleryTitle}
            </h2>
            <ImageGalleryLightbox images={gallery} columns={2} />
          </div>
        </div>
      </section>
    </div>
  );
}
