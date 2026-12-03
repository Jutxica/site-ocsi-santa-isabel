import Link from "next/link";
import { Mail, Phone, MapPin, Heart, MessageCircle } from "lucide-react";
import { SITE_LINKS, type Locale } from "@/lib/site-config";
import type { Dictionary } from "@/i18n/types";
import type { CmsSettings } from "@/lib/cms-types";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
  siteLinks?: CmsSettings["siteLinks"];
}

export function Footer({ locale, dict, siteLinks }: FooterProps) {
  const links = siteLinks ?? SITE_LINKS;
  const l = (path: string) => `/${locale}${path}`;

  return (
    <footer className="bg-forest-dark text-white/90">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1 space-y-4">
            <div className="inline-block bg-white rounded-2xl p-3.5 shadow-sm">
              <img
                src="/images/00_identidade_e_ui/logo-ocsi-vertical.png"
                alt="O.C.S.I."
                className="h-24 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/75 leading-relaxed">
              {dict.meta.tagline}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                Facebook
              </a>
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                Instagram
              </a>
              <a
                href={links.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                YouTube
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* A Instituição */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sage mb-4">
              {dict.footer.aboutColumn}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href={l("/quem-somos")} className="hover:text-white transition-colors">
                  {dict.nav.aboutItems.ocsi}
                </Link>
              </li>
              <li>
                <Link href={l("/quem-somos/historico")} className="hover:text-white transition-colors">
                  {dict.nav.aboutItems.history}
                </Link>
              </li>
              <li>
                <Link href={l("/mana-titi")} className="hover:text-white transition-colors">
                  {dict.nav.aboutItems.manaTiti}
                </Link>
              </li>
              <li>
                <Link href={l("/quem-somos/equipe")} className="hover:text-white transition-colors">
                  {dict.nav.aboutItems.team}
                </Link>
              </li>
              <li>
                <Link href={l("/organograma")} className="hover:text-white transition-colors">
                  {dict.nav.aboutItems.orgChart}
                </Link>
              </li>
              <li>
                <Link href={l("/transparencia")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.transparency}
                </Link>
              </li>
              <li>
                <Link href={l("/premiacoes")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.awards}
                </Link>
              </li>
              <li>
                <Link href={l("/noticias")} className="hover:text-white transition-colors">
                  {locale === "pt" ? "Notícias" : "News"}
                </Link>
              </li>
              <li>
                <Link href={l("/blog")} className="hover:text-white transition-colors">
                  {locale === "pt" ? "Blog & Reflexões" : "Blog & Stories"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Programas & Projectos */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sage mb-4">
              {dict.footer.actionsColumn}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href={l("/o-que-fazemos")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.overview}
                </Link>
              </li>
              <li>
                <Link href={l("/o-que-fazemos/casa-da-crianca")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.casaDaCrianca}
                </Link>
              </li>
              <li>
                <Link href={l("/o-que-fazemos/cic")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.cic}
                </Link>
              </li>
              <li>
                <Link href={l("/o-que-fazemos/flor-do-saber")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.florDoSaber}
                </Link>
              </li>
              <li>
                <Link href={l("/o-que-fazemos/nossa-voz")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.nossaVoz}
                </Link>
              </li>
              <li>
                <Link href={l("/o-que-fazemos/nosso-pao")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.nossoPao}
                </Link>
              </li>
              <li>
                <Link href={l("/gala-solidaria")} className="hover:text-white transition-colors">
                  {locale === "pt" ? "Gala Solidária (Giving Gala)" : "Giving Gala 2026"}
                </Link>
              </li>
              <li>
                <Link href={l("/o-que-ja-fizemos")} className="hover:text-white transition-colors">
                  {dict.nav.actionItems.pastProjects}
                </Link>
              </li>
            </ul>
          </div>

          {/* Faça Sua Parte */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sage mb-4">
              {dict.footer.partColumn}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href={l("/doe-agora")} className="hover:text-white transition-colors">
                  {dict.common.donateNow}
                </Link>
              </li>
              <li>
                <Link href={l("/parcerias#voluntariado")} className="hover:text-white transition-colors">
                  {dict.footer.beVolunteer}
                </Link>
              </li>
              <li>
                <Link href={l("/parcerias#seja-parceiro")} className="hover:text-white transition-colors">
                  {dict.footer.bePartner}
                </Link>
              </li>
              <li>
                <a
                  href={links.sisterDomingas}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Sister Domingas Foundation
                </a>
              </li>
            </ul>
            <Link
              href={l("/doe-agora")}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors"
            >
              <Heart className="w-4 h-4 fill-current" />
              {dict.common.donateNow}
            </Link>
          </div>

          {/* Contactos */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sage mb-4">
              {dict.footer.contactColumn}
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sage mt-0.5 shrink-0" />
                <a
                  href={`mailto:${links.emails[0]}`}
                  className="hover:text-white text-xs sm:text-sm break-all sm:break-normal"
                >
                  {links.emails[0]}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sage mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <p className="whitespace-nowrap">
                    <span className="text-white/60 block text-xs">{dict.common.secretaria}</span>
                    {links.phoneSecretaria}
                  </p>
                  <p className="whitespace-nowrap">
                    <span className="text-white/60 block text-xs">{dict.common.diretoria}</span>
                    {links.phoneDiretoria}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sage mt-0.5 shrink-0" />
                <span>{links.address}</span>
              </li>
            </ul>
            <a
              href={links.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#25D366]/20 hover:bg-[#25D366]/30 text-white border border-[#25D366]/40 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {dict.common.whatsappSecretary}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>{dict.footer.copyright}</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1">
            <span>Luanda · Viana · Angola</span>
            <span className="hidden sm:inline text-white/30">·</span>
            <p>
              {locale === "pt" ? "Feito com dedicação por " : "Crafted with dedication by "}
              <a
                href="https://www.linkedin.com/in/jo%C3%A3o-rodrigues-utxica-7a2556343/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors font-medium"
              >
                Utxica
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
