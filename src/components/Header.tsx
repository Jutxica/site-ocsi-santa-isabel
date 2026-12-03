"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Heart, Globe } from "lucide-react";
import type { Locale } from "@/lib/site-config";
import type { Dictionary } from "@/i18n/types";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"about" | "actions" | null>(
    null
  );
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const otherLocale: Locale = locale === "pt" ? "en" : "pt";
  const switchedPath = pathname
    ? pathname.replace(new RegExp(`^/${locale}(/|$)`), `/${otherLocale}$1`)
    : `/${otherLocale}`;

  const l = (path: string) => `/${locale}${path}`;

  const aboutGroups = [
    {
      title: dict.nav.aboutGroups.identity,
      links: [
        { href: l("/quem-somos"), label: dict.nav.aboutItems.ocsi },
        { href: l("/quem-somos/historico"), label: dict.nav.aboutItems.history },
        { href: l("/mana-titi"), label: dict.nav.aboutItems.manaTiti },
        { href: l("/noticias"), label: locale === "pt" ? "Notícias" : "News" },
        { href: l("/blog"), label: locale === "pt" ? "Blog & Reflexões" : "Blog & Stories" },
      ],
    },
    {
      title: dict.nav.aboutGroups.governance,
      links: [
        { href: l("/quem-somos/equipe"), label: dict.nav.aboutItems.team },
        { href: l("/organograma"), label: dict.nav.aboutItems.orgChart },
        { href: l("/quem-somos/grupos"), label: dict.nav.aboutItems.groups },
        { href: l("/transparencia"), label: dict.nav.actionItems.transparency },
        { href: l("/premiacoes"), label: dict.nav.actionItems.awards },
      ],
    },
  ];

  const actionGroups = [
    {
      title: dict.nav.actionGroups.renascer,
      links: [
        { href: l("/o-que-fazemos"), label: dict.nav.actionItems.overview },
        {
          href: l("/o-que-fazemos/casa-da-crianca"),
          label: dict.nav.actionItems.casaDaCrianca,
        },
        { href: l("/o-que-fazemos/cic"), label: dict.nav.actionItems.cic },
        {
          href: l("/o-que-fazemos/quem-ajuda-e-ajudado"),
          label: dict.nav.actionItems.quemAjuda,
        },
      ],
    },
    {
      title: dict.nav.actionGroups.education,
      links: [
        {
          href: l("/o-que-fazemos/flor-do-saber"),
          label: dict.nav.actionItems.florDoSaber,
        },
        {
          href: l("/o-que-fazemos/nossa-voz"),
          label: dict.nav.actionItems.nossaVoz,
        },
        {
          href: l("/o-que-fazemos/nosso-pao"),
          label: dict.nav.actionItems.nossoPao,
        },
        {
          href: l("/gala-solidaria"),
          label: locale === "pt" ? "Gala Solidária (Giving Gala)" : "Giving Gala 2026",
        },
        {
          href: l("/o-que-ja-fizemos"),
          label: dict.nav.actionItems.pastProjects,
        },
      ],
    },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-sand-dark"
          : "bg-white/90 backdrop-blur-sm border-b border-sand-dark/60"
      }`}
    >
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          {/* Logo */}
          <Link
            href={l("")}
            className="flex items-center gap-2 shrink-0 group min-w-0"
          >
            <img
              src="/images/00_identidade_e_ui/logo-ocsi-horizontal.png"
              alt="O.C.S.I. — Obra de Caridade da Criança Santa Isabel"
              className="h-10 sm:h-12 md:h-14 w-auto max-w-[170px] sm:max-w-none object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            <Link
              href={l("")}
              className="px-3.5 py-2 text-sm font-medium text-ink hover:text-forest rounded-lg hover:bg-sage/40 transition-colors"
            >
              {dict.nav.home}
            </Link>

            {/* A Instituição — Grouped 2-column dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("about")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === "about" ? null : "about")
                }
                className="flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-ink hover:text-forest rounded-lg hover:bg-sage/40 transition-colors"
                aria-expanded={openDropdown === "about"}
              >
                {dict.nav.about}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "about" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "about" && (
                <div className="absolute left-0 top-full pt-2 w-[520px]">
                  <div className="bg-white rounded-2xl shadow-xl border border-sand-dark p-5 grid grid-cols-2 gap-6">
                    {aboutGroups.map((group) => (
                      <div key={group.title}>
                        <p className="px-3 pb-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-earth border-b border-sand-dark">
                          {group.title}
                        </p>
                        <div className="space-y-0.5">
                          {group.links.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block px-3 py-2 text-sm text-ink hover:text-forest hover:bg-sage/40 rounded-lg transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Programas & Projectos — Grouped 2-column dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("actions")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === "actions" ? null : "actions")
                }
                className="flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-ink hover:text-forest rounded-lg hover:bg-sage/40 transition-colors"
                aria-expanded={openDropdown === "actions"}
              >
                {dict.nav.actions}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "actions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "actions" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[560px]">
                  <div className="bg-white rounded-2xl shadow-xl border border-sand-dark p-5 grid grid-cols-2 gap-6">
                    {actionGroups.map((group) => (
                      <div key={group.title}>
                        <p className="px-3 pb-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-earth border-b border-sand-dark">
                          {group.title}
                        </p>
                        <div className="space-y-0.5">
                          {group.links.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block px-3 py-2 text-sm text-ink hover:text-forest hover:bg-sage/40 rounded-lg transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href={l("/parcerias")}
              className="px-3.5 py-2 text-sm font-medium text-ink hover:text-forest rounded-lg hover:bg-sage/40 transition-colors"
            >
              {dict.nav.partners}
            </Link>

            <Link
              href={l("/contactos")}
              className="px-3.5 py-2 text-sm font-medium text-ink hover:text-forest rounded-lg hover:bg-sage/40 transition-colors"
            >
              {dict.nav.contact}
            </Link>
          </nav>

          {/* Right controls: Language switcher + Donate CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={switchedPath}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest border border-forest/25 rounded-full hover:bg-sage/50 transition-colors"
              title={
                locale === "pt" ? "Switch to English" : "Mudar para Português"
              }
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{locale === "pt" ? "EN" : "PT"}</span>
            </a>
            <Link
              href={l("/doe-agora")}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full shadow-sm transition-all hover:shadow-md"
            >
              <Heart className="w-4 h-4 fill-current" />
              {dict.nav.donate}
            </Link>
          </div>

          {/* Mobile buttons */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={switchedPath}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold uppercase text-forest border border-forest/25 rounded-full"
            >
              <Globe className="w-3.5 h-3.5" />
              {locale === "pt" ? "EN" : "PT"}
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-ink hover:bg-sage/40 transition-colors"
              aria-label={dict.nav.menuLabel}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-sand-dark max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-5 space-y-5">
            <Link
              href={l("")}
              className="block py-1.5 text-base font-semibold text-ink hover:text-forest"
            >
              {dict.nav.home}
            </Link>

            {/* A Instituição */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-forest">
                {dict.nav.about}
              </p>
              {aboutGroups.map((group) => (
                <div key={group.title} className="pl-3 space-y-1 border-l-2 border-sage">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-earth pt-1">
                    {group.title}
                  </p>
                  {group.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-1.5 text-sm text-ink-muted hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>

            {/* Programas & Projectos */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-forest">
                {dict.nav.actions}
              </p>
              {actionGroups.map((group) => (
                <div key={group.title} className="pl-3 space-y-1 border-l-2 border-sage">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-earth pt-1">
                    {group.title}
                  </p>
                  {group.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-1.5 text-sm text-ink-muted hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-3 border-t border-sand-dark">
              <Link
                href={l("/parcerias")}
                className="py-2 text-base font-semibold text-ink hover:text-forest"
              >
                {dict.nav.partners}
              </Link>
              <Link
                href={l("/contactos")}
                className="py-2 text-base font-semibold text-ink hover:text-forest"
              >
                {dict.nav.contact}
              </Link>
              <Link
                href={l("/doe-agora")}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full"
              >
                <Heart className="w-4 h-4 fill-current" />
                {dict.nav.donate}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
