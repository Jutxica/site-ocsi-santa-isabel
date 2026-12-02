"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface MarsScrollProviderProps {
  locale: "pt" | "en";
  children: React.ReactNode;
}

export function MarsScrollProvider({ locale, children }: MarsScrollProviderProps) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const observed = new WeakSet<HTMLElement>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;
          const rect = entry.boundingClientRect;

          if (entry.isIntersecting) {
            target.classList.remove("out-top", "out-bottom");
            target.classList.add("in");
          } else {
            target.classList.remove("in");
            if (rect.top < 0) {
              target.classList.add("out-top");
              target.classList.remove("out-bottom");
            } else {
              target.classList.add("out-bottom");
              target.classList.remove("out-top");
            }
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    const registerElements = () => {
      // Collect explicit .rv elements plus semantic content blocks inside sections (skipping top hero)
      const sections = root.querySelectorAll<HTMLElement>("section");
      const candidates: HTMLElement[] = [];

      // Explicit .rv anywhere
      root.querySelectorAll<HTMLElement>(".rv").forEach((el) => {
        candidates.push(el);
      });

      // Auto-enhance every section after the first hero section
      sections.forEach((section, secIdx) => {
        if (secIdx === 0) return;

        // Find individual cards, articles, grid items, headings, figures, blockquotes
        const items = section.querySelectorAll<HTMLElement>(
          "h2, article, figure, blockquote, .grid > div, .grid > a, .grid > button"
        );

        items.forEach((el) => {
          // Skip elements inside already-selected ancestors or inside fixed modals/lightboxes
          if (el.closest("[role='dialog']")) return;
          // Skip very tall container wrappers (> 900px) so they never fail to intersect
          if (el.offsetHeight > 900) return;
          // Skip if an ancestor is already marked .rv
          if (el.parentElement?.closest(".rv")) return;

          el.classList.add("rv");
          candidates.push(el);
        });
      });

      let idx = 0;
      candidates.forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        el.style.transitionDelay = `${(idx % 4) * 0.08}s`;
        idx += 1;
        io.observe(el);
      });
    };

    registerElements();

    // Watch for dynamic filter changes (e.g. OrgChartInteractive filter tabs)
    const mo = new MutationObserver(() => {
      registerElements();
    });
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return (
    <main ref={rootRef} className="flex-1">
      {children}
    </main>
  );
}
