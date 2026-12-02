"use client";

import { useState } from "react";
import { Heart, ExternalLink, Check } from "lucide-react";
import { SITE_LINKS } from "@/lib/site-config";
import type { Dictionary } from "@/i18n/types";

interface DonateInteractiveTiersProps {
  dict: Dictionary["donate"];
}

export function DonateInteractiveTiers({ dict }: DonateInteractiveTiersProps) {
  const [selected, setSelected] = useState<number | "other">(0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {dict.tiers.map((tier, idx) => {
          const isSelected = selected === idx;
          return (
            <button
              key={tier.usd}
              type="button"
              onClick={() => setSelected(idx)}
              className={`text-left rounded-2xl p-6 border-2 transition-all flex flex-col justify-between ${
                isSelected
                  ? "border-terracotta bg-white shadow-md ring-2 ring-terracotta/15"
                  : "border-sand-dark bg-white/80 hover:border-forest/40 hover:bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-2xl font-bold text-forest">
                    {tier.usd}
                  </span>
                  {isSelected && (
                    <span className="w-6 h-6 rounded-full bg-terracotta text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-terracotta mt-1">
                  ≈ {tier.kz}
                </p>
                <p className="mt-4 text-sm text-ink-muted leading-relaxed">
                  {tier.impact}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Outro valor */}
      <button
        type="button"
        onClick={() => setSelected("other")}
        className={`w-full text-left rounded-2xl p-6 border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          selected === "other"
            ? "border-terracotta bg-white shadow-md ring-2 ring-terracotta/15"
            : "border-sand-dark bg-white/80 hover:border-forest/40 hover:bg-white"
        }`}
      >
        <div>
          <p className="font-serif text-xl font-semibold text-forest">
            {dict.otherAmountTitle}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{dict.otherAmountDesc}</p>
        </div>
        {selected === "other" && (
          <span className="w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </span>
        )}
      </button>

      {/* Main PayPal CTA */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={SITE_LINKS.paypalDonate}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
        >
          <Heart className="w-5 h-5 fill-current" />
          {dict.donatePaypalCta}
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
