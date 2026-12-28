import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { pageHead, serviceJsonLd } from "@/lib/seo";
import hero from "@/assets/hero-solutions.jpg";
import { messagesForLocale } from "@/i18n/fromMatches";
import { useT, useI18n } from "@/i18n/context";
import { localizedOfferings } from "@/i18n/localized";

export const Route = createFileRoute("/solutions/")({
  loader: ({ context }) => ({ locale: context.locale }),
  head: ({ loaderData }) => {
    const t = messagesForLocale(loaderData?.locale);
    return pageHead({
      title: t.meta.solutions.title,
      description: t.meta.solutions.description,
      path: "/solutions",
      image: hero,
      breadcrumbs: [
        { name: t.common.home, path: "/" },
        { name: t.nav.solutions, path: "/solutions" },
      ],
      jsonLd: serviceJsonLd({
        name: t.nav.solutions,
        description: t.meta.solutions.description,
        path: "/solutions",
      }),
    });
  },
  component: SolutionsPage,
});

function SolutionsPage() {
  const t = useT();
  const { locale } = useI18n();
  const offerings = localizedOfferings(locale);

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.solutions.hero.eyebrow}
        title={t.solutions.hero.title}
        subtitle={t.solutions.hero.subtitle}
        image={hero}
        imageAlt="Earth from low orbit for InSAR solutions"
        height="short"
      />
      <section className="container-x py-20 md:py-28">
        <p className="mb-12 max-w-3xl text-foreground/70">
          {t.solutions.intro.split(/\{|\}/).reduce<React.ReactNode[]>((acc, part, i) => {
            if (part === "insarSolutions") {
              acc.push(
                <Link key={i} to="/insar-solutions" className="underline underline-offset-4 hover:text-foreground">
                  {t.solutions.introLinks.insarSolutions}
                </Link>,
              );
            } else if (part === "insarAnalytics") {
              acc.push(
                <Link key={i} to="/insar-analytics" className="underline underline-offset-4 hover:text-foreground">
                  {t.solutions.introLinks.insarAnalytics}
                </Link>,
              );
            } else if (part) {
              acc.push(part);
            }
            return acc;
          }, [])}
        </p>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {offerings.map((o) => (
            <li key={o.slug}>
              <Link
                to={o.to}
                className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-card transition hover:border-white/25"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={o.image}
                    alt={`${o.title} InSAR monitoring`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] tracking-[0.2em] text-foreground/85 backdrop-blur-sm">
                    {o.number}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-display text-2xl">{o.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/70">{o.tagline}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm text-foreground/80 group-hover:text-foreground">
                    {t.solutions.open} <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CTASection />
    </SiteLayout>
  );
}
