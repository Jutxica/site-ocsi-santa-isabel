import Link from "next/link";
import { Heart, ArrowRight, MessageCircle, ExternalLink } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function HomePage({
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

  return (
    <div>
      {/* 1. HERO */}
      <section className="relative min-h-[82svh] lg:min-h-[84svh] max-h-[980px] flex items-end lg:items-center bg-forest-dark overflow-hidden">
        {/* Foto posicionada para destacar o rosto no topo em mobile e na direita em desktop/TV */}
        <div className="absolute inset-0 lg:left-[26%]">
          <img
            src={cms.settings.heroImage}
            alt={dict.meta.siteName}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-[center_18%] lg:object-[center_20%]"
          />
        </div>

        {/* Degradê direcional: em mobile protege a base deixando o rosto visível no topo; em desktop/TV protege a esquerda */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(to top, #1f3915 0%, rgba(31,57,21,0.94) 42%, rgba(31,57,21,0.55) 64%, rgba(31,57,21,0.12) 85%, rgba(31,57,21,0) 100%)",
          }}
        />
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #1f3915 0%, #1f3915 30%, rgba(31,57,21,0.92) 42%, rgba(31,57,21,0.55) 54%, rgba(31,57,21,0.12) 68%, rgba(31,57,21,0) 82%)",
          }}
        />

        <div className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-44 pb-12 sm:pt-52 sm:pb-16 lg:py-28">
          <div className="max-w-xl">
            <h1 className="font-serif text-[clamp(1.75rem,3.6vw,3.15rem)] font-semibold text-white leading-[1.14] tracking-[-0.025em]">
              {dict.home.heroQuote}
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base font-medium text-sage tracking-wide">
              — {dict.home.heroVerse}
            </p>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-[48ch]">
              {dict.home.heroSubtitle}
            </p>
            <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href={l("/doe-agora")}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full shadow-lg transition-colors min-h-[44px]"
              >
                <Heart className="w-5 h-5 fill-current" />
                {dict.common.donateNow}
              </Link>
              <Link
                href={l("/o-que-fazemos")}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/12 hover:bg-white/22 border border-white/25 rounded-full transition-colors min-h-[44px]"
              >
                {dict.nav.actions}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT COUNTERS */}
      <section className="py-16 sm:py-24 bg-white border-b border-sand-dark">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
              {dict.home.impactTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {dict.home.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-sand rounded-2xl p-5 sm:p-7 border border-sand-dark flex flex-col items-center justify-center text-center"
              >
                <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-[-0.02em] tabular-nums whitespace-nowrap">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    locale={loc}
                  />
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-ink-muted leading-snug max-w-[22ch]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* UNICEF callout */}
          <div className="mt-14 rounded-2xl bg-sage/55 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="max-w-[65ch]">
              <p className="font-serif text-lg sm:text-xl font-semibold text-forest-dark">
                {dict.home.unicefTitle}
              </p>
              <p className="mt-1 text-sm sm:text-base text-forest-dark/85">
                {dict.home.unicefText}
              </p>
            </div>
            <span className="text-xs font-semibold text-forest-dark bg-white/80 px-3.5 py-1.5 rounded-full shrink-0">
              {dict.home.unicefSource}
            </span>
          </div>
        </div>
      </section>

      {/* 3. QUER FAZER A DIFERENÇA BANNER */}
      <section className="relative py-20 sm:py-28 bg-forest-dark overflow-hidden">
        <img
          src="/images/01_home/banner-faca-diferenca-home.webp"
          alt={dict.home.differenceTitle}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-forest-dark/75" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-[-0.02em]">
            {dict.home.differenceTitle}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-sage/95 max-w-[58ch] mx-auto leading-relaxed">
            {dict.home.differenceText}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={SITE_LINKS.paypalDonate}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full shadow-lg transition-colors"
            >
              <Heart className="w-4 h-4 fill-current" />
              {dict.common.donateNow} (PayPal)
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href={l("/doe-agora")}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-forest-dark bg-white hover:bg-sand rounded-full transition-colors"
            >
              {dict.common.learnMore}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. QUEM SOMOS + VIDEO INSTITUCIONAL */}
      <section className="py-16 sm:py-24 2xl:py-28 bg-sand">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest leading-tight tracking-[-0.02em]">
                {dict.home.aboutTitle}
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                {dict.home.aboutP1}
              </p>
              <p className="text-base text-ink-muted leading-relaxed">
                {dict.home.aboutP2}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href={l("/quem-somos")}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-full transition-colors"
                >
                  {dict.common.learnMore}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={l("/doe-agora")}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-terracotta bg-terracotta-soft hover:bg-terracotta hover:text-white rounded-full transition-colors"
                >
                  <Heart className="w-4 h-4" />
                  {dict.common.donateNow}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <YouTubeEmbed
                videoId={SITE_LINKS.youtubeInstitutionalId}
                title={dict.home.videoLabel}
                poster="/images/01_home/thumb-video-institucional.webp"
              />
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/01_home/quem-somos-home-01.webp"
                  alt="O.C.S.I."
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover rounded-2xl"
                />
                <img
                  src="/images/01_home/quem-somos-home-02.webp"
                  alt="O.C.S.I."
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MANA TITI QUOTE FEATURE */}
      <section className="py-20 sm:py-24 bg-white border-y border-sand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="md:col-span-5">
              <img
                src="/images/03_mana_titi/banner-mana-titi.webp"
                alt="Irmã Domingas Loureiro — Mana Titi"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="md:col-span-7 space-y-5">
              <blockquote className="font-serif text-2xl sm:text-3xl font-medium text-forest leading-snug tracking-[-0.015em]">
                {dict.home.manaTitiQuote}
              </blockquote>
              <p className="text-sm font-semibold text-ink-muted">
                {loc === "pt"
                  ? "— Irmã Domingas Loureiro (Mana Titi)"
                  : "— Sister Domingas Loureiro (Mana Titi)"}
              </p>
              <div className="pt-2">
                <Link
                  href={l("/mana-titi")}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-forest-dark bg-sage hover:bg-sage-mid/35 rounded-full transition-colors"
                >
                  {dict.home.manaTitiCta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THREE PILLARS / O QUE FAZEMOS */}
      <section className="py-16 sm:py-24 2xl:py-28 bg-sand">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
                {dict.home.pillarsTitle}
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                {dict.home.pillarsSubtitle}
              </p>
            </div>
            <Link
              href={l("/o-que-fazemos")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors shrink-0"
            >
              {dict.common.viewAllProjects}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {dict.home.pillars.map((pillar) => (
              <Link
                key={pillar.href}
                href={l(pillar.href)}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-sand-dark">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-white/95 text-forest-dark rounded-full">
                    {pillar.tag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl font-semibold text-forest group-hover:text-terracotta transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">
                    {pillar.description}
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

      {/* 6B. IMMERSIVE PHOTO MOSAIC — A VIDA NA CASA DA CRIANÇA */}
      <section className="py-16 sm:py-24 bg-white border-t border-sand-dark">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest tracking-[-0.02em]">
              {loc === "pt"
                ? "A vida na Casa da Criança"
                : "Life at Casa da Criança"}
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              {loc === "pt"
                ? "Cada sorriso, oficina, canto e refeição partilhada conta a história de crianças que encontram aqui um lar e um futuro."
                : "Every smile, workshop, song, and shared meal tells the story of children who find a home and a future here."}
            </p>
          </div>

          <ImageGalleryLightbox
            columns={4}
            featuredFirst
            images={[
              {
                src: "/images/04_o_que_fazemos/nossa_voz_coral/banner-coral-flor-do-imbondeiro.webp",
                alt: "Coral Flor do Imbondeiro",
                caption:
                  loc === "pt"
                    ? "Coral Flor do Imbondeiro — Música que expressa fé e esperança"
                    : "Flor do Imbondeiro Choir — Music expressing faith and hope",
              },
              {
                src: "/images/04_o_que_fazemos/atividades/07-oficinas-de-arte-educacao.webp",
                alt: "Oficinas de Arte Educação",
                caption:
                  loc === "pt"
                    ? "Oficinas de Arte Educação — Criatividade e autoconhecimento"
                    : "Art Education Workshops — Creativity and self-expression",
              },
              {
                src: "/images/04_o_que_fazemos/nosso_pao_mbolo_yetu/mbolo-yetu-galeria-01.webp",
                alt: "Projecto M’Bolo Yetu",
                caption:
                  loc === "pt"
                    ? "M’Bolo Yetu — Formação de jovens na padaria comunitária"
                    : "M’Bolo Yetu — Youth vocational training in our bakery",
              },
              {
                src: "/images/04_o_que_fazemos/atividades/01-aula-de-informatica.webp",
                alt: "Aula de Informática",
                caption:
                  loc === "pt"
                    ? "Aulas de Informática — Preparando jovens para o futuro"
                    : "Computer Classes — Preparing youth for the future",
              },
              {
                src: "/images/06_parcerias_e_voluntariado/voluntariado/voluntariado-01.webp",
                alt: "Voluntariado na O.C.S.I.",
                caption:
                  loc === "pt"
                    ? "Voluntariado — Laços de cuidado e fraternidade"
                    : "Volunteering — Bonds of care and solidarity",
              },
            ]}
          />
        </div>
      </section>

      {/* 6C. TRUST & INSTITUTIONAL PARTNERS STRIP */}
      {cms.partners.length > 0 && (
        <section className="py-14 sm:py-16 bg-sand border-t border-sand-dark">
          <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest tracking-[-0.02em]">
                  {loc === "pt"
                    ? "Quem caminha connosco"
                    : "Partners who walk with us"}
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  {loc === "pt"
                    ? "Empresas, instituições e fundações que confiam na transparência e missão da O.C.S.I."
                    : "Organizations, companies, and foundations trusting O.C.S.I.'s mission and accountability."}
                </p>
              </div>
              <Link
                href={l("/parcerias")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-terracotta transition-colors shrink-0"
              >
                {loc === "pt" ? "Ver todos os parceiros" : "View all partners"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
              {cms.partners.slice(0, 6).map((partner) => (
                <div
                  key={partner.name}
                  className="bg-white rounded-xl px-4 py-5 flex items-center justify-center h-24 border border-sand-dark/70"
                >
                  <img
                    src={partner.src}
                    alt={partner.name}
                    loading="lazy"
                    className="max-h-12 w-auto max-w-[130px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. CONTACT STRIP */}
      <section className="relative py-16 sm:py-20 bg-forest overflow-hidden">
        <img
          src="/images/01_home/banner-rodape-contatos.webp"
          alt={dict.home.contactStripTitle}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-[-0.02em]">
              {dict.home.contactStripTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-sage/90">
              {dict.home.contactStripSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <a
              href={SITE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-forest-dark bg-white hover:bg-sand rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#16A34A]" />
              {dict.common.talkToUs}
            </a>
            <Link
              href={l("/contactos")}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/40 hover:bg-white/15 rounded-full transition-colors"
            >
              {dict.nav.contact}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
