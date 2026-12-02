import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/i18n";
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
  const dict = getDictionary(locale);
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
  const dict = getDictionary(locale as Locale);

  return (
    <>
      <Header key={`header-${locale}`} locale={locale as Locale} dict={dict} />
      <MarsScrollProvider locale={locale as Locale}>{children}</MarsScrollProvider>
      <Footer key={`footer-${locale}`} locale={locale as Locale} dict={dict} />
    </>
  );
}
