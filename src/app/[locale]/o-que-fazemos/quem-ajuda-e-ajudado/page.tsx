import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function QuemAjudaPage({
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

  const gallery = [1, 2, 3, 4].map((n) => ({
    src: `/images/04_o_que_fazemos/quem_ajuda_e_ajudado/quem-ajuda-galeria-0${n}.webp`,
    alt: `${dict.quemAjuda.title} (${n})`,
  }));

  return (
    <div>
      <PageHero
        eyebrow={dict.quemAjuda.programBadge}
        title={dict.quemAjuda.title}
        image="/images/04_o_que_fazemos/quem_ajuda_e_ajudado/banner-quem-ajuda-e-ajudado.webp"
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

          {dict.quemAjuda.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg text-ink-muted leading-[1.8]"
            >
              {p}
            </p>
          ))}

          <div className="mt-8 rounded-2xl bg-forest text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold">
                {dict.quemAjuda.ctaTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/85">
                {dict.quemAjuda.ctaSubtitle}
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
        </div>
      </section>

      <section className="py-16 bg-white border-t border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest mb-8">
            {dict.quemAjuda.galleryTitle}
          </h2>
          <ImageGalleryLightbox images={gallery} columns={2} />
        </div>
      </section>
    </div>
  );
}
