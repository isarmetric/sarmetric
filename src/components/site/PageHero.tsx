import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  height?: "full" | "tall" | "short";
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  height = "tall",
  children,
}: PageHeroProps) {
  const minHeight =
    height === "short"
      ? "min-h-[62vh]"
      : height === "full"
        ? "min-h-screen"
        : "min-h-[72vh]";

  return (
    <section className={`relative flex ${minHeight} items-end overflow-hidden bg-black pt-28 md:pt-36`}>
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/35 via-background/55 to-background" />
      <div className="container-x relative w-full pb-16 text-center md:pb-24">
        <h1 className="text-display text-hero mx-auto max-w-4xl fade-up">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-foreground/70 md:text-lg fade-up">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-3 fade-up">{children}</div>}
      </div>
    </section>
  );
}
