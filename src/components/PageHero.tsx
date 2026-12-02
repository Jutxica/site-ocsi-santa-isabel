interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
  compact?: boolean;
}

export function PageHero({
  title,
  subtitle,
  image,
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden bg-forest-dark ${
        compact ? "py-16 sm:py-24 2xl:py-28" : "py-20 sm:py-28 2xl:py-36"
      }`}
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/70 to-forest-dark/45" />
      <div className="relative max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-serif text-[clamp(1.85rem,4vw,3.35rem)] font-semibold text-white tracking-[-0.025em] leading-[1.12]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 sm:mt-5 max-w-[62ch] mx-auto text-sm sm:text-base md:text-lg text-sage/95 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
