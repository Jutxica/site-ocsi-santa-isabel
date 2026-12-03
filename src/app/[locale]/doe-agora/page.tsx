import Link from "next/link";
import { MessageCircle, ExternalLink, ArrowRight } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { DonateInteractiveTiers } from "@/components/DonateInteractiveTiers";
import { CopyButton } from "@/components/CopyButton";
import { ImageGalleryLightbox } from "@/components/ImageGalleryLightbox";

export default async function DonatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();
  const dict = cms[loc];
  const BANK_ACCOUNTS = cms.settings.bankAccounts;
  const SITE_LINKS = cms.settings.siteLinks;
  const d = dict.donate;

  return (
    <div>
      <PageHero
        eyebrow={dict.common.donateNow}
        title={d.title}
        subtitle={d.subtitle}
        image="/images/07_faca_a_diferenca/banner-faca-a-diferenca.webp"
      />

      {/* Intro + Interactive Impact Tiers */}
      <section className="py-16 sm:py-20 bg-sand">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            {d.introParagraphs.map((p, i) => (
              <p
                key={i}
                className="text-base sm:text-lg text-ink-muted leading-relaxed"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="pt-4">
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl font-semibold text-forest">
                {d.tiersTitle}
              </h2>
              <p className="mt-2 text-base text-ink-muted">{d.tiersSubtitle}</p>
            </div>
            <DonateInteractiveTiers dict={d} />
          </div>

          {/* Human visual strip */}
          <div className="pt-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest text-center mb-6">
              {loc === "pt"
                ? "O seu apoio ganha rosto todos os dias"
                : "Your generosity comes to life every day"}
            </h2>
            <ImageGalleryLightbox
              columns={4}
              images={[
                {
                  src: "/images/04_o_que_fazemos/nosso_pao_mbolo_yetu/mbolo-yetu-galeria-03.webp",
                  alt: "Alimentação diária",
                  caption:
                    loc === "pt" ? "Alimentação e nutrição" : "Daily meals & nutrition",
                },
                {
                  src: "/images/04_o_que_fazemos/atividades/03-reforco-escolar.webp",
                  alt: "Acompanhamento escolar",
                  caption:
                    loc === "pt" ? "Educação e reforço escolar" : "Education & tutoring",
                },
                {
                  src: "/images/04_o_que_fazemos/quem_ajuda_e_ajudado/quem-ajuda-galeria-02.webp",
                  alt: "Acolhimento e cuidado",
                  caption:
                    loc === "pt" ? "Acolhimento e cuidado" : "Shelter & daily care",
                },
                {
                  src: "/images/06_parcerias_e_voluntariado/voluntariado/voluntariado-02.webp",
                  alt: "Alegria das crianças",
                  caption:
                    loc === "pt" ? "Futuro com dignidade" : "A future with dignity",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Bank Transfers: Angola & Portugal */}
      <section className="py-16 sm:py-24 bg-white border-t border-sand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
              {d.bankSectionTitle}
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              {d.bankSectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Angola */}
            <div className="bg-sand rounded-2xl p-8 border border-sand-dark space-y-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-forest text-white text-xs font-bold tracking-wider shrink-0">
                  AO
                </span>
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  {d.angolaTitle}
                </h3>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-sand-dark">
                  <dt className="text-ink-muted">{d.bankLabels.bank}</dt>
                  <dd className="font-semibold text-ink">
                    {BANK_ACCOUNTS.angola.bank}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-sand-dark">
                  <dt className="text-ink-muted">{d.bankLabels.accountName}</dt>
                  <dd className="font-semibold text-ink">
                    {BANK_ACCOUNTS.angola.accountName}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-sand-dark">
                  <dt className="text-ink-muted">
                    {d.bankLabels.accountNumber}
                  </dt>
                  <dd className="flex items-center gap-2 font-mono font-semibold text-ink">
                    <span>{BANK_ACCOUNTS.angola.accountNumber}</span>
                    <CopyButton
                      value={BANK_ACCOUNTS.angola.accountNumber}
                      labelCopy={dict.common.copy}
                      labelCopied={dict.common.copied}
                    />
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-sand-dark">
                  <dt className="text-ink-muted shrink-0">{d.bankLabels.iban}</dt>
                  <dd className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-ink break-all">
                    <span>{BANK_ACCOUNTS.angola.iban}</span>
                    <CopyButton
                      value={BANK_ACCOUNTS.angola.iban}
                      labelCopy={dict.common.copy}
                      labelCopied={dict.common.copied}
                    />
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="text-ink-muted">{d.bankLabels.nif}</dt>
                  <dd className="flex items-center gap-2 font-mono font-semibold text-ink">
                    <span>{BANK_ACCOUNTS.angola.nif}</span>
                    <CopyButton
                      value={BANK_ACCOUNTS.angola.nif}
                      labelCopy={dict.common.copy}
                      labelCopied={dict.common.copied}
                    />
                  </dd>
                </div>
              </dl>
            </div>

            {/* Portugal */}
            <div className="bg-sand rounded-2xl p-8 border border-sand-dark space-y-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-terracotta text-white text-xs font-bold tracking-wider shrink-0">
                  PT
                </span>
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  {d.portugalTitle}
                </h3>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-sand-dark">
                  <dt className="text-ink-muted">{d.bankLabels.bank}</dt>
                  <dd className="font-semibold text-ink">
                    {BANK_ACCOUNTS.portugal.bank}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-sand-dark">
                  <dt className="text-ink-muted">{d.bankLabels.accountName}</dt>
                  <dd className="font-semibold text-ink">
                    {BANK_ACCOUNTS.portugal.accountName}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-sand-dark">
                  <dt className="text-ink-muted">
                    {d.bankLabels.accountNumber}
                  </dt>
                  <dd className="flex items-center gap-2 font-mono font-semibold text-ink">
                    <span>{BANK_ACCOUNTS.portugal.accountNumber}</span>
                    <CopyButton
                      value={BANK_ACCOUNTS.portugal.accountNumber}
                      labelCopy={dict.common.copy}
                      labelCopied={dict.common.copied}
                    />
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-sand-dark">
                  <dt className="text-ink-muted shrink-0">{d.bankLabels.iban}</dt>
                  <dd className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-ink break-all">
                    <span>{BANK_ACCOUNTS.portugal.iban}</span>
                    <CopyButton
                      value={BANK_ACCOUNTS.portugal.iban}
                      labelCopy={dict.common.copy}
                      labelCopied={dict.common.copied}
                    />
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="text-ink-muted">{d.bankLabels.swift}</dt>
                  <dd className="flex items-center gap-2 font-mono font-semibold text-ink">
                    <span>{BANK_ACCOUNTS.portugal.swift}</span>
                    <CopyButton
                      value={BANK_ACCOUNTS.portugal.swift}
                      labelCopy={dict.common.copy}
                      labelCopied={dict.common.copied}
                    />
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* USA 501(c)(3) Tax-Deductible Foundation Card */}
          <div className="mt-8 bg-sand rounded-2xl p-8 border border-sand-dark space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-earth text-white text-xs font-bold tracking-wider shrink-0">
                  US
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-forest">
                    {loc === "pt"
                      ? "Nos Estados Unidos (501(c)(3) Dedutível de Impostos)"
                      : "In the United States (501(c)(3) Tax-Deductible)"}
                  </h3>
                  <p className="text-xs font-semibold text-earth">
                    {BANK_ACCOUNTS.usa.organization}
                  </p>
                </div>
              </div>
              <a
                href={BANK_ACCOUNTS.usa.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-full shrink-0 transition-colors"
              >
                sisterdomingas.org
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="text-sm text-ink-muted leading-relaxed">
              {loc === "pt"
                ? "Doações realizadas através da The Sister Domingas & Friends Foundation (organização 501(c)(3) registada nos EUA) emitem recibo oficial para dedução fiscal. Também é possível enviar cheques ou ordens de pagamento por correio para:"
                : "Contributions made through The Sister Domingas & Friends Foundation (a U.S.-registered 501(c)(3) non-profit) are tax-deductible with an official receipt. Checks or money orders may also be mailed to:"}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sand-dark text-sm">
              <span className="font-mono text-xs sm:text-sm font-semibold text-ink">
                {BANK_ACCOUNTS.usa.organization} — {BANK_ACCOUNTS.usa.mailingAddress}
              </span>
              <CopyButton
                value={`${BANK_ACCOUNTS.usa.organization}, ${BANK_ACCOUNTS.usa.mailingAddress}`}
                labelCopy={dict.common.copy}
                labelCopied={dict.common.copied}
              />
            </div>
          </div>

          {/* Note & WhatsApp */}
          <div className="mt-10 rounded-2xl bg-sage/50 border border-sage-mid/30 p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">
                {d.paypalNoteTitle}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-ink-muted">
                {d.paypalNoteText}
              </p>
            </div>
            <a
              href={SITE_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-full shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {dict.common.whatsappSecretary}
            </a>
          </div>

          {/* Donor FAQ — open editorial objection handling */}
          <div className="mt-16 pt-14 border-t border-sand-dark">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest tracking-[-0.02em]">
                  {loc === "pt"
                    ? "Transparência & dúvidas frequentes"
                    : "Transparency & donor FAQ"}
                </h2>
                <p className="mt-3 text-base text-ink-muted leading-relaxed">
                  {loc === "pt"
                    ? "Cada contributo é acompanhado com responsabilidade pela Direção Geral da O.C.S.I. em Viana, Luanda."
                    : "Every contribution is stewarded responsibly by O.C.S.I.'s General Board in Viana, Luanda."}
                </p>
                <Link
                  href={`/${loc}/transparencia`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark transition-colors"
                >
                  {loc === "pt"
                    ? "Consultar página de Transparência"
                    : "Visit Transparency page"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <dl className="lg:col-span-7 divide-y divide-sand-dark border-y border-sand-dark">
                {(loc === "pt"
                  ? [
                      {
                        q: "Para onde vai exatamente a minha doação?",
                        a: "Os recursos financiam diretamente alimentação diária, cuidados médicos, material escolar, manutenção dos 9 grupos de acolhimento e projectos de autonomia como a Padaria M’Bolo Yetu e a escola Flor do Saber.",
                      },
                      {
                        q: "Posso receber comprovativo ou dedução fiscal?",
                        a: "Sim. Para transferências em Angola ou Portugal, basta enviar o comprovativo por WhatsApp ou e-mail para emissão de recibo institucional. Doadores nos Estados Unidos podem doar pela The Sister Domingas & Friends Foundation (501(c)(3)) com dedução fiscal.",
                      },
                      {
                        q: "Posso contribuir mensalmente ou doar em géneros?",
                        a: "Sim. Tanto o apoio recorrente quanto doações de alimentos, roupa, livros, medicamentos ou equipamentos são bem-vindos — fale com a nossa secretaria no WhatsApp para coordenar.",
                      },
                      {
                        q: "Posso visitar a Casa da Criança Santa Isabel?",
                        a: "Recebemos visitas agendadas de benfeitores, famílias, empresas e voluntários em Viana, Luanda, respeitando sempre a privacidade e a rotina escolar das crianças.",
                      },
                    ]
                  : [
                      {
                        q: "Where does my donation go?",
                        a: "Funds directly support daily nutritious meals, medical care, school supplies, the 9 residential groups, and self-sufficiency initiatives such as M’Bolo Yetu Bakery and Flor do Saber School.",
                      },
                      {
                        q: "Can I receive a receipt or tax deduction?",
                        a: "Yes. For transfers in Angola or Portugal, send your receipt via WhatsApp or email for institutional confirmation. U.S. donors can give through The Sister Domingas & Friends Foundation (501(c)(3)) for a tax-deductible receipt.",
                      },
                      {
                        q: "Can I give monthly or donate in-kind supplies?",
                        a: "Yes. Recurring sponsorships as well as donations of food, clothing, books, medicines, or equipment are deeply appreciated — message our secretary on WhatsApp to coordinate.",
                      },
                      {
                        q: "Can I visit Casa da Criança Santa Isabel?",
                        a: "We welcome scheduled visits from donors, companies, and volunteers in Viana, Luanda, always respecting the children's privacy and school routines.",
                      },
                    ]
                ).map((faq) => (
                  <div key={faq.q} className="py-5">
                    <dt className="font-serif text-lg font-semibold text-forest">
                      {faq.q}
                    </dt>
                    <dd className="mt-2 text-sm sm:text-base text-ink-muted leading-relaxed">
                      {faq.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <p className="mt-12 text-center font-serif text-xl text-forest">
            {d.closingMessage}
          </p>
        </div>
      </section>
    </div>
  );
}
