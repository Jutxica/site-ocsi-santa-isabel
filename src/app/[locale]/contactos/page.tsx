import { MessageCircle, ExternalLink } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const SITE_LINKS = cms.settings.siteLinks;

  return (
    <div>
      <PageHero
        title={dict.contact.title}
        subtitle={dict.contact.subtitle}
        image="/images/01_home/banner-rodape-contatos.webp"
        compact
      />

      <section className="py-16 sm:py-24 bg-sand">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* WhatsApp highlight */}
          <div className="rounded-2xl bg-forest text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.015em]">
                {dict.contact.whatsappCardTitle}
              </h2>
              <p className="mt-2.5 text-base text-sage/90 leading-relaxed">
                {dict.contact.whatsappCardDesc}
              </p>
            </div>
            <a
              href={SITE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-forest-dark bg-white hover:bg-sand rounded-full shrink-0 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-[#16A34A]" />
              {dict.contact.whatsappCardCta}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Telefones */}
            <div className="bg-white rounded-2xl p-7 border border-sand-dark space-y-4">
              <h3 className="font-serif text-xl font-semibold text-forest pb-3 border-b border-sand-dark">
                {dict.contact.phonesTitle}
              </h3>
              <div className="space-y-2.5 text-sm text-ink-muted">
                <p>
                  <span className="font-semibold text-ink">
                    {dict.common.secretaria}:
                  </span>{" "}
                  <a
                    href={`tel:${SITE_LINKS.phoneSecretaria.replace(/\s+/g, "")}`}
                    className="hover:text-terracotta tabular-nums"
                  >
                    {SITE_LINKS.phoneSecretaria}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-ink">
                    {dict.common.diretoria}:
                  </span>{" "}
                  <a
                    href={`tel:${SITE_LINKS.phoneDiretoria.replace(/\s+/g, "")}`}
                    className="hover:text-terracotta tabular-nums"
                  >
                    {SITE_LINKS.phoneDiretoria}
                  </a>
                </p>
              </div>
            </div>

            {/* E-mails */}
            <div className="bg-white rounded-2xl p-7 border border-sand-dark space-y-4">
              <h3 className="font-serif text-xl font-semibold text-forest pb-3 border-b border-sand-dark">
                {dict.contact.emailsTitle}
              </h3>
              <ul className="space-y-2 text-sm text-ink-muted">
                {SITE_LINKS.emails.map((email) => (
                  <li key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="hover:text-terracotta break-all"
                    >
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Endereço */}
            <div className="bg-white rounded-2xl p-7 border border-sand-dark space-y-4">
              <h3 className="font-serif text-xl font-semibold text-forest pb-3 border-b border-sand-dark">
                {dict.contact.addressTitle}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {SITE_LINKS.address}
              </p>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="bg-white rounded-2xl p-8 border border-sand-dark">
            <h3 className="font-serif text-2xl font-semibold text-forest mb-5">
              {dict.contact.socialTitle}
            </h3>
            <div className="flex flex-wrap gap-3">
              {[
                { name: "Facebook", href: SITE_LINKS.facebook },
                { name: "Instagram (@casadacriancasantaisabel)", href: SITE_LINKS.instagram },
                { name: "YouTube (Casa da Criança Santa Isabel)", href: SITE_LINKS.youtubeChannel },
                { name: "LinkedIn (Sister Domingas)", href: SITE_LINKS.linkedin },
                { name: "Sister Domingas Foundation", href: SITE_LINKS.sisterDomingas },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-forest bg-sand hover:bg-sage rounded-full border border-sand-dark transition-colors"
                >
                  {social.name}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
