import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n";
import { getCmsData } from "@/lib/cms-store";
import { LOCALES, type Locale } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MarsScrollProvider } from "@/components/MarsScrollProvider";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const cms = await getCmsData();
  const dict = locale === "en" ? cms.en : cms.pt;
  return {
    title: {
      default: dict.meta.siteName,
      template: `%s | ${dict.meta.shortName}`,
    },
    description: dict.meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  const cms = await getCmsData();
  const dict = locale === "en" ? cms.en : cms.pt;

  return (
    <>
      <Header key={`header-${locale}`} locale={locale as Locale} dict={dict} />
      <MarsScrollProvider locale={locale as Locale}>{children}</MarsScrollProvider>
      <Footer
        key={`footer-${locale}`}
        locale={locale as Locale}
        dict={dict}
        siteLinks={cms.settings.siteLinks}
      />
    </>
  );
}
