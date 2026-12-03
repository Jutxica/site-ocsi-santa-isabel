import { PageHero } from "@/components/PageHero";
import { PostListingClient } from "@/components/PostListingClient";
import { getCmsData } from "@/lib/cms-store";
import type { Locale } from "@/lib/site-config";

export default async function BlogPage({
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
        title={loc === "pt" ? "Blog & Reflexões" : "Blog & Stories"}
        subtitle={
          loc === "pt"
            ? "Histórias de vida, educação, autonomia juvenil e reflexões sobre o cuidado à infância em Angola."
            : "Stories of hope, education, youth empowerment, and reflections on caring for children in Angola."
        }
        image="/images/04_o_que_fazemos/atividades/07-oficinas-de-arte-educacao.webp"
        compact
      />

      <section className="py-16 sm:py-24 bg-sand">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <PostListingClient
            locale={loc}
            basePath="blog"
            posts={cms.blog}
          />
        </div>
      </section>
    </div>
  );
}
