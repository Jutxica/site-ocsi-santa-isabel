"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/lib/site-config";

interface OrgChartInteractiveProps {
  locale: Locale;
  dict: Dictionary["orgChart"];
  learnMoreLabel: string;
}

type UnitFilter = "all" | "casa" | "passagem" | "escolas";

export function OrgChartInteractive({
  locale,
  dict,
  learnMoreLabel,
}: OrgChartInteractiveProps) {
  const [filter, setFilter] = useState<UnitFilter>("all");
  const lv = dict.levels;
  const l = (path: string) => `/${locale}${path}`;

  const filterLabels: { id: UnitFilter; label: string }[] =
    locale === "pt"
      ? [
          { id: "all", label: "Visão Completa" },
          { id: "casa", label: "Casa da Criança" },
          { id: "passagem", label: "Casa de Passagem" },
          { id: "escolas", label: "Escolas (Camosse & Esperança)" },
        ]
      : [
          { id: "all", label: "Full Structure" },
          { id: "casa", label: "Casa da Criança" },
          { id: "passagem", label: "Transit Home" },
          { id: "escolas", label: "Schools (Camosse & Esperança)" },
        ];

  return (
    <div className="space-y-12">
      {/* NÍVEL 1: DIREÇÃO GERAL + ASSESSORIA DIRETA */}
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted text-center">
          {lv.directionTitle}
        </p>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Direção Geral */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-terracotta text-white p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  O.C.S.I.
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.015em]">
                  {lv.directionName}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
                  {lv.directionDesc}
                </p>
              </div>
            </div>

            {/* Connector + Secretaria & Comunicação */}
            <div className="lg:col-span-6 relative">
              <div className="hidden lg:block absolute -left-6 top-1/2 w-6 h-px bg-forest/35" />
              <div className="rounded-2xl bg-white border border-sand-dark p-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                  {lv.advisoryLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-forest-dark text-white p-4 space-y-1.5">
                    <h3 className="font-semibold text-sm">
                      {lv.secretary.title}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed">
                      {lv.secretary.desc}
                    </p>
                  </div>
                  <div className="rounded-xl bg-forest text-white p-4 space-y-1.5">
                    <h3 className="font-semibold text-sm">
                      {lv.communications.title}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed">
                      {lv.communications.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical stem down to Level 2 */}
        <div className="flex justify-center">
          <div className="w-px h-10 bg-forest/30" />
        </div>
      </div>

      {/* NÍVEL 2: DEPARTAMENTOS DE GESTÃO E SUPORTE */}
      <div className="space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted text-center">
          {lv.adminTitle}
        </p>

        <div className="relative">
          <div className="hidden lg:block absolute -top-5 left-[12.5%] right-[12.5%] h-px bg-forest/30" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {lv.adminDepts.map((dept) => (
              <div
                key={dept.id}
                className="relative bg-white rounded-2xl border border-sand-dark p-6 flex flex-col"
              >
                <div className="hidden lg:block absolute -top-5 left-1/2 -translate-x-1/2 w-px h-5 bg-forest/30" />
                <h3 className="font-serif text-lg font-semibold text-forest leading-tight">
                  {dept.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">
                  {dept.desc}
                </p>
                {dept.subItems && (
                  <div className="mt-4 pt-4 border-t border-sand-dark flex flex-wrap gap-1.5">
                    {dept.subItems.map((sub) => (
                      <span
                        key={sub}
                        className="px-2.5 py-1 text-xs font-medium bg-sand text-earth border border-sand-dark rounded-md"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Vertical stem down to Level 3 */}
        <div className="flex justify-center pt-2">
          <div className="w-px h-10 bg-forest/30" />
        </div>
      </div>

      {/* NÍVEL 3: UNIDADES DE MISSÃO E ATENDIMENTO DIRETO */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {lv.unitsTitle}
          </p>
          <p className="mt-2 text-base text-ink-muted">{lv.unitsSubtitle}</p>

          {/* Interactive Unit Filter */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {filterLabels.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                  filter === f.id
                    ? "bg-forest text-white"
                    : "bg-white text-ink-muted border border-sand-dark hover:border-forest/40 hover:text-forest"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3A. ESCOLAS COMUNITÁRIAS (CAMOSSE & ESPERANÇA) */}
        {(filter === "all" || filter === "escolas") && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#1F3A52] text-white p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-2">
                  {lv.escolaCamosse.tag}
                </p>
                <h3 className="font-serif text-2xl font-semibold tracking-[-0.015em]">
                  {lv.escolaCamosse.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed">
                  {lv.escolaCamosse.desc}
                </p>
              </div>
              <Link
                href={l("/o-que-fazemos/flor-do-saber")}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/95 hover:text-white"
              >
                {learnMoreLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl bg-[#2D3654] text-white p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-2">
                  {lv.escolaEsperanca.tag}
                </p>
                <h3 className="font-serif text-2xl font-semibold tracking-[-0.015em]">
                  {lv.escolaEsperanca.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed">
                  {lv.escolaEsperanca.desc}
                </p>
              </div>
              <Link
                href={l("/o-que-fazemos/flor-do-saber")}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/95 hover:text-white"
              >
                {learnMoreLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* 3B. CASA DA CRIANÇA SANTA ISABEL (ESTRUTURA COMPLETA) */}
        {(filter === "all" || filter === "casa") && (
          <div className="rounded-2xl bg-white border border-sand-dark overflow-hidden">
            {/* Header da Unidade */}
            <div className="bg-forest-dark text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sage mb-2">
                  {lv.casaDaCrianca.tag}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.015em]">
                  {lv.casaDaCrianca.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-white/85 max-w-2xl">
                  {lv.casaDaCrianca.desc}
                </p>
              </div>
              <Link
                href={l("/o-que-fazemos/casa-da-crianca")}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-forest-dark bg-white hover:bg-sand rounded-full shrink-0 transition-colors"
              >
                {learnMoreLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Corpo da Árvore da Casa da Criança */}
            <div className="p-6 sm:p-9 space-y-8 bg-sand/40">
              {/* Coordenação + C.I.C./Berçário */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5">
                  <div className="rounded-xl bg-forest text-white px-6 py-4 text-center">
                    <h4 className="font-serif text-xl font-semibold">
                      {lv.casaDaCrianca.coordination}
                    </h4>
                  </div>
                </div>

                <div className="lg:col-span-7 relative">
                  <div className="hidden lg:block absolute -left-6 top-1/2 w-6 h-px bg-forest/35" />
                  <div className="rounded-xl bg-sage/75 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h4 className="font-serif text-lg font-semibold text-forest-dark">
                      {lv.casaDaCrianca.cicNursery.title}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {lv.casaDaCrianca.cicNursery.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 text-xs font-semibold bg-white text-forest-dark rounded-md"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Supervisão (Diurno / Noturno) */}
              <div className="max-w-2xl mx-auto">
                <div className="flex justify-center -mt-4 mb-4">
                  <div className="w-px h-6 bg-forest/30" />
                </div>
                <div className="rounded-xl bg-white border border-forest/30 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <h4 className="font-serif text-xl font-semibold text-forest">
                    {lv.casaDaCrianca.supervision.title}
                  </h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="px-3.5 py-1.5 text-xs font-semibold bg-sand text-ink rounded-md border border-sand-dark">
                      {lv.casaDaCrianca.supervision.shifts[0]}
                    </span>
                    <span className="px-3.5 py-1.5 text-xs font-semibold bg-forest-dark text-white rounded-md">
                      {lv.casaDaCrianca.supervision.shifts[1]}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 Ramos Operacionais abaixo da Supervisão */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
                {/* Educador */}
                <div className="bg-white rounded-xl border border-sand-dark p-5 space-y-3">
                  <h5 className="font-serif text-base font-semibold text-forest leading-tight">
                    {lv.casaDaCrianca.branches.educator.title}
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {lv.casaDaCrianca.branches.educator.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs font-medium bg-sage/60 text-forest-dark rounded-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Setores de Apoio */}
                <div className="bg-white rounded-xl border border-sand-dark p-5 space-y-3">
                  <h5 className="font-serif text-base font-semibold text-forest leading-tight">
                    {lv.casaDaCrianca.branches.support.title}
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {lv.casaDaCrianca.branches.support.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs font-medium bg-sand text-ink rounded-md border border-sand-dark"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Relações Públicas */}
                <div className="bg-white rounded-xl border border-sand-dark p-5 space-y-2.5">
                  <h5 className="font-serif text-base font-semibold text-forest leading-tight">
                    {lv.casaDaCrianca.branches.publicRelations.title}
                  </h5>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {lv.casaDaCrianca.branches.publicRelations.desc}
                  </p>
                </div>

                {/* Saúde */}
                <div className="bg-white rounded-xl border border-sand-dark p-5 space-y-3">
                  <h5 className="font-serif text-base font-semibold text-forest leading-tight">
                    {lv.casaDaCrianca.branches.health.title}
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {lv.casaDaCrianca.branches.health.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs font-semibold bg-terracotta-soft text-earth rounded-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3C. CASA DE PASSAGEM */}
        {(filter === "all" || filter === "passagem") && (
          <div className="rounded-2xl bg-white border border-sand-dark overflow-hidden">
            <div className="bg-earth text-white p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-2">
                {lv.casaDePassagem.tag}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.015em]">
                {lv.casaDePassagem.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/85 max-w-2xl">
                {lv.casaDePassagem.desc}
              </p>
            </div>

            <div className="p-6 sm:p-8 bg-sand/40 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white rounded-xl border border-sand-dark p-5 space-y-3">
                <h4 className="font-serif text-lg font-semibold text-earth">
                  {lv.casaDePassagem.educators.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {lv.casaDePassagem.educators.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-xs font-semibold bg-terracotta-soft text-earth rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-sand-dark p-5 flex items-center">
                <h4 className="font-serif text-lg font-semibold text-earth leading-snug">
                  {lv.casaDePassagem.operations}
                </h4>
              </div>

              <div className="bg-white rounded-xl border border-sand-dark p-5 flex items-center">
                <h4 className="font-serif text-lg font-semibold text-earth">
                  {lv.casaDePassagem.security}
                </h4>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
