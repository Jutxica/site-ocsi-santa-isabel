import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://ocsiangola.org");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Obra de Caridade da Criança Santa Isabel (O.C.S.I.)",
  description:
    "Desde 1996, acolhendo, protegendo e promovendo o desenvolvimento de crianças e jovens em situação de vulnerabilidade em Luanda, Angola.",
  openGraph: {
    type: "website",
    siteName: "O.C.S.I. — Casa da Criança Santa Isabel",
    title: "Obra de Caridade da Criança Santa Isabel (O.C.S.I.)",
    description:
      "Desde 1996, acolhendo, protegendo e educando crianças e jovens em Viana, Luanda, Angola.",
    images: [
      {
        url: "/images/01_home/hero-principal.webp",
        width: 1200,
        height: 630,
        alt: "Obra de Caridade da Criança Santa Isabel — Viana, Luanda, Angola",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Obra de Caridade da Criança Santa Isabel (O.C.S.I.)",
    description:
      "Desde 1996, acolhendo, protegendo e educando crianças e jovens em Viana, Luanda, Angola.",
    images: ["/images/01_home/hero-principal.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-sand text-ink">
        {children}
      </body>
    </html>
  );
}
