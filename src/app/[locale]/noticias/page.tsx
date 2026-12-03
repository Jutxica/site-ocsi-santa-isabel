import { PageHero } from "@/components/PageHero";
import { PostListingClient } from "@/components/PostListingClient";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "pt") as Locale;
  const cms = await getCmsData();

  return (
    <div>
      <PageHero
        title={loc === "pt" ? "Notícias" : "News"}
        subtitle={
          loc === "pt"
            ? "Acompanhe as atualizações, campanhas, obras e conquistas da Obra de Caridade da Criança Santa Isabel."
            : "Follow official updates, campaigns, milestones, and stories from Saint Isabel's Children's Charity."
        }
        image="/images/06_parcerias_e_voluntariado/atividades_parceiros/parceiros-atividade-01.webp"
        compact
      />

      <section className="py-16 sm:py-24 bg-sand">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <PostListingClient
            locale={loc}
            basePath="noticias"
            posts={cms.news}
          />
        </div>
      </section>
    </div>
  );
}
