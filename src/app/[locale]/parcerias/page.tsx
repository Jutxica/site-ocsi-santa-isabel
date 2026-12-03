import { MessageCircle } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const PARTNER_LOGOS = cms.partners;
  const SITE_LINKS = cms.settings.siteLinks;

  const partnerActivityImages = [
    {
      src: "/images/06_parcerias_e_voluntariado/atividades_parceiros/parceiros-atividade-01.webp",
      alt: `${dict.partners.partnerGalleryTitle} 1`,
    },
    {
      src: "/images/06_parcerias_e_voluntariado/atividades_parceiros/parceiros-atividade-02.webp",
      alt: `${dict.partners.partnerGalleryTitle} 2`,
    },
  ];

  const volunteerImages = [1, 2, 3, 4].map((n) => ({
    src: `/images/06_parcerias_e_voluntariado/voluntariado/voluntariado-0${n}.webp`,
    alt: `${dict.partners.volunteerGalleryTitle} ${n}`,
  }));

  return (
    <div>
      <PageHero
        eyebrow={dict.nav.partners}
        title={dict.partners.title}
        subtitle={dict.partners.subtitle}
        image="/images/06_parcerias_e_voluntariado/banner-parcerias.webp"
      />

      {/* Intro + Logos */}
      <section className="py-16 sm:py-20 bg-sand">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {dict.partners.introParagraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg text-ink-muted leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest text-center mb-8">
            {dict.partners.logosTitle}
          </h2>
          {/* Infinite smooth marquee of partner logos (pauses on hover) */}
          <div className="relative overflow-hidden py-2">
            <div className="mars-marquee-track gap-5">
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  className="w-48 shrink-0 bg-white rounded-2xl p-5 border border-sand-dark flex flex-col items-center justify-center gap-3"
                  title={partner.name}
                >
                  <img
                    src={partner.src}
                    alt={partner.name}
                    loading="lazy"
                    className="max-h-14 w-auto object-contain"
                  />
                  <span className="text-[11px] font-medium text-ink-muted text-center line-clamp-2">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Seja um Parceiro */}
      <section
        id="seja-parceiro"
        className="py-16 sm:py-20 bg-white border-y border-sand-dark scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-2xl bg-forest text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold">
                {dict.partners.becomePartnerTitle}
              </h2>
              <p className="mt-3 text-base text-white/85 leading-relaxed">
                {dict.partners.becomePartnerText}
              </p>
              <p className="mt-3 text-sm font-semibold text-sage">
                {dict.partners.becomePartnerCta}
              </p>
            </div>
            <a
              href={SITE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-forest-dark bg-white hover:bg-sand rounded-full shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#16A34A]" />
              {dict.common.talkToUs}
            </a>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold text-forest mb-5">
              {dict.partners.partnerGalleryTitle}
            </h3>
            <ImageGalleryLightbox images={partnerActivityImages} columns={2} />
          </div>
        </div>
      </section>

      {/* Seja um Voluntário */}
      <section
        id="voluntariado"
        className="py-16 sm:py-20 bg-sand scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-2xl bg-terracotta-soft border border-terracotta/25 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold text-forest">
                {dict.partners.becomeVolunteerTitle}
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                {dict.partners.becomeVolunteerText}
              </p>
              <p className="mt-3 text-sm font-semibold text-earth">
                {dict.partners.becomeVolunteerCta}
              </p>
            </div>
            <a
              href={SITE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {dict.common.talkToUs}
            </a>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold text-forest mb-5">
              {dict.partners.volunteerGalleryTitle}
            </h3>
            <ImageGalleryLightbox images={volunteerImages} columns={4} />
          </div>
        </div>
      </section>
    </div>
  );
}
